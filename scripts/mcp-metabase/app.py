import os
import re
import httpx
from mcp.server.fastmcp import FastMCP

# Referência local (Cursor IDE / Claude Code) — espelho de
# ResultadosDigitais/saas-internal scripts/mcp-metabase (PR #18139).
# Os agentes Agent SDK usam agents/shared/metabase-connection.ts.

METABASE_URL = "https://rd-contas.appspot.com"
USERNAME = os.getenv("METABASE_USERNAME")
PASSWORD = os.getenv("METABASE_PASSWORD")

mcp = FastMCP("Metabase-0.54-Bridge")

# Palavras que mudam estado. Checadas depois de tirar comentários e literais,
# para não barrar coluna tipo updated_at nem o texto 'update' dentro de aspas.
_WRITE_WORD = re.compile(
    r"\b("
    r"insert|update|delete|drop|alter|truncate|create|grant|revoke|copy|"
    r"call|execute|merge|vacuum|refresh|comment|lock|reindex|cluster|"
    r"discard|attach|detach|pragma|begin|commit|rollback|savepoint|"
    r"setval|nextval|set"
    r")\b",
    re.IGNORECASE,
)


def reject_write_sql(sql: str) -> str | None:
    """Retorna mensagem de bloqueio, ou None se a SQL for um único SELECT."""
    stripped = re.sub(r"/\*[\s\S]*?\*/", " ", sql)
    stripped = re.sub(r"--[^\n]*", " ", stripped)
    no_literals = re.sub(r"'(?:''|[^'])*'", "''", stripped)
    no_literals = re.sub(r'"(?:[^"]|"")*"', '""', no_literals)
    body = no_literals.strip().rstrip(";").strip()
    if not body:
        return "SQL vazia. Somente SELECT é permitido."
    if ";" in body:
        return "Apenas uma instrução SELECT é permitida."
    if not re.match(r"(?is)^(select|with)\b", body):
        return "Somente SELECT (ou WITH … SELECT). UPDATE, INSERT e DDL estão bloqueados."
    if _WRITE_WORD.search(body):
        return "UPDATE, INSERT e qualquer escrita estão bloqueados. Somente SELECT."
    return None


def get_metabase_session():
    """Autentica na API do Metabase e retorna o token de sessão."""
    url = f"{METABASE_URL}/api/session"
    payload = {"username": USERNAME, "password": PASSWORD}

    response = httpx.post(url, json=payload)
    response.raise_for_status()

    return response.json().get("id")


@mcp.tool()
def run_metabase_query(database_id: int, sql_query: str) -> str:
    """
    Executa uma query SQL ad-hoc no Metabase.
    Útil para consultar dados de tabelas específicas.

    SOMENTE SELECT (ou WITH … SELECT). UPDATE, INSERT, DELETE e DDL são
    rejeitados antes de chegar na API. Se o resultado vier vazio, rode uma query de
    controle (ex.: select current_database()) antes de concluir que o dado não
    existe: vazio pode ser database_id errado.

    Louis / text-to-sql: use SOMENTE RDContas - Follower (database_id 4).
    Procure no Follower a tabela relacionada ao pedido. Nao use Domain
    Payments, Domains Taxes nem outros databases.
    Confirme com select current_database() se precisar.
    """
    blocked = reject_write_sql(sql_query)
    if blocked:
        return blocked

    try:
        session_token = get_metabase_session()

        url = f"{METABASE_URL}/api/dataset"
        headers = {
            "Content-Type": "application/json",
            "X-Metabase-Session": session_token,
        }
        payload = {
            "database": database_id,
            "type": "native",
            "native": {"query": sql_query},
        }

        response = httpx.post(url, headers=headers, json=payload)
        response.raise_for_status()
        data = response.json()

        if "data" in data and "rows" in data["data"]:
            columns = [col["name"] for col in data["data"]["cols"]]
            rows = data["data"]["rows"]
            return str({"columns": columns, "rows": rows})

        return "Query executada, mas não retornou linhas no formato esperado."

    except httpx.HTTPError as e:
        return f"Erro ao comunicar com o Metabase: {str(e)}"
    except Exception as e:
        return f"Erro interno no servidor MCP: {str(e)}"


if __name__ == "__main__":
    mcp.run()
