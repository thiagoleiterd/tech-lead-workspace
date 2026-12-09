# MCP Metabase (RD Contas)

Referência local baseada em `ResultadosDigitais/saas-internal` PR #18139
(Ana Bruna). Expõe `run_metabase_query` contra `https://rd-contas.appspot.com`.

**Regra de ouro:** senha nunca vai para arquivo versionado nem para config de
cliente. Use `METABASE_USERNAME` / `METABASE_PASSWORD` no ambiente do SO ou no
`.env` local (gitignored).

## Dois caminhos

| Uso | Onde |
|-----|------|
| Agentes Harvey/Donna/Jessica/Mike | `agents/shared/metabase-connection.ts` (já ligado em cada `bot/mcp-connections/metabase.ts`) |
| Cursor IDE / Claude Code (stdio Python) | `app.py` neste diretório |

VPN FortiClient conectada é obrigatória — sem ela o Metabase responde 403.
Preferir conta Metabase **somente leitura**.

## Agentes (Agent SDK)

1. Credenciais no `.env` da raiz do workspace:

```bash
./scripts/mcp-metabase/setup-metabase-credentials
# ou edite .env:
# METABASE_USERNAME=voce@rdstation.com
# METABASE_PASSWORD=...
```

2. `npm run serve` e peça no chat:

> Rode `SELECT 1 AS ok` no Metabase com `database_id` 4 (RDContas - Follower).

Esperado: `{"ok":true,"columns":["ok"],"rows":[[1]]}`.

## Cursor IDE (opcional, Python)

```bash
cd scripts/mcp-metabase
uv venv .venv
uv pip install --python .venv/bin/python -r requirements.txt
chmod +x setup-metabase-credentials
./setup-metabase-credentials
```

(`mcp` está pinado em `<2` por causa do FastMCP da referência original.)

Em `~/.cursor/mcp.json`:

```json
"metabase": {
  "command": "/ABS/tech-lead-workspace/scripts/mcp-metabase/.venv/bin/python",
  "args": ["/ABS/tech-lead-workspace/scripts/mcp-metabase/app.py"],
  "env": {
    "METABASE_USERNAME": "${env:METABASE_USERNAME}",
    "METABASE_PASSWORD": "${env:METABASE_PASSWORD}"
  }
}
```

Reinicie o Cursor após logout/login do Ubuntu para herdar `environment.d`.
