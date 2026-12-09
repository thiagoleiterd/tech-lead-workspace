# Conectores MCP — tech-lead-workspace

## Mapa

| Necessidade | Conexão | Como autentica | Onde |
|-------------|---------|----------------|------|
| Jira (Atlassian) | OAuth direto | `agent-sdk mcp oauth jira` | `agents/*/bot/mcp-connections/jira.ts` |
| Slack | Cursor account | Login no browser (OAuth Cursor) | `slack.ts` (read+write; envio só com pedido explícito) |
| Gmail | Cursor account | Login no browser (OAuth Cursor) | `account.ts` |
| Google Calendar | Cursor account | Login no browser (OAuth Cursor) | `account.ts` |
| Google Docs | Cursor account | Login no browser (OAuth Cursor) | `account.ts` |
| Google Drive | Cursor account | Login no browser (OAuth Cursor) | `account.ts` |
| Google Sheets | Cursor account | Login no browser (OAuth Cursor) | `account.ts` |
| Incident.io | Cursor account | Login no browser (OAuth Cursor) | `account.ts` |
| Datadog | Cursor account | Login no browser (OAuth Cursor) | `account.ts` |
| GitHub | stdio Docker | `GITHUB_PERSONAL_ACCESS_TOKEN` | `github.ts` |
| Rollbar | stdio npx | `ROLLBAR_ACCESS_TOKEN` | `rollbar.ts` |
| Metabase (RD Contas) | stdio Python | `METABASE_USERNAME` / `METABASE_PASSWORD` | `metabase.ts` → `scripts/mcp-metabase/app.py` |
| Peers do Harvey | Agent MCP | local serve multiagente | `donna.ts`, `jessica.ts`, `mike.ts`, `louis.ts`, `rachel.ts` |
| GitHub (Rachel, write) | stdio Docker | `GITHUB_PERSONAL_ACCESS_TOKEN` | `agents/rachel/.../github.ts` (`read`+`write`) |
| Slack (Rachel) | Cursor account | Login no browser | `agents/rachel/.../slack.ts` (envio só com pedido explícito) |

Conexões de leitura usam `optional: true` e `effects: "read"` na fundação:
o agente sobe mesmo se um conector faltar, e prioriza tools anotadas como leitura.
Slack fica em `slack.ts` com `effects: ["read", "write"]` (sem
`slack_create_conversation`); a política de “só enviar com pedido explícito”
vive nas instructions.

Jira fica em `https://mcp.atlassian.com/v2/mcp` com `oauth: true` (não depende
do bridge `cursorAccount`, que hoje não expõe Atlassian).

## Setup local

1. No Cursor, conecte/authorize os plugins MCP (incluindo **Datadog** via login no browser).
2. `cp .env.example .env` e preencha GitHub, Rollbar e Metabase (somente leitura).
3. Garanta Docker rodando (GitHub MCP) e VPN FortiClient (Metabase).
4. `npx agent-sdk login` com a mesma conta Cursor.
5. `npx agent-sdk mcp oauth jira` (ou Connect no playground) para Atlassian.
6. `npm run validate`
7. `npm run info` e confira `connections` / tools MCP.
8. `npm run serve` / `npm run dev`

Metabase: `./scripts/mcp-metabase/setup-metabase-credentials` ou edite `.env`.
Detalhes e caminho Cursor IDE (Python): `scripts/mcp-metabase/README.md`.

Se o serve mostrar **MCP authorization needed**, abra o link de integrações,
clique Connect e reinicie. GitHub/Rollbar/Metabase sobem via `.env`.

## Nomes dos servers no `account.ts`

Os nomes em `servers: [...]` MUST bater com os nomes em **Cursor → MCP /
Connectors**. Se o Incident.io aparecer como `incident_io`, ou o Datadog com
outro label, ajuste a lista em `account.ts`.

## Política de escrita

Mesmo com tools de escrita disponíveis:

- rascunho primeiro quando o texto ainda não foi revisado;
- approve / pedido humano explícito neste turno antes de postar/enviar/criar issue;
- Donna, Jessica, Harvey e Rachel **podem** enviar no Slack só se o humano pedir
  explicitamente o envio; nunca em schedule/rotina;
- Rachel: branch/PR só após aprovação da implementação; mensagem de review
  também exige pedido explícito de envio neste turno;
- Porta-Voz continua em rascunho até approve;
- Mike **não** comunica cliente nem executa rollback.

## Sobre o warning do `validate`

`npx agent-sdk validate` **não** carrega `.env` / `.env.local` sozinho (isso
acontece em `serve` / `dev`). O warning de `${ROLLBAR_ACCESS_TOKEN}` com o
`.env` preenchido é esperado nesse comando.

Use:

```bash
npm run validate   # carrega .env via node --env-file
```

Em runtime (`npm run dev` / `agent-sdk serve`), o SDK carrega `.env.local` e
depois `.env` automaticamente.
