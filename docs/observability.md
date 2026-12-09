# Observabilidade do gabinete

## Eventos mínimos

O hook `agents/harvey/bot/hooks/audit.ts` registra (sem PII de payload):

| Evento | Quando |
|--------|--------|
| `turn.completed` | Turno bem-sucedido |
| `turn.failed` | Falha / cancelamento |
| `action.approval_requested` | Tool com `needsApproval` estacionada |
| `action.approval_resolved` | Approve/deny humano |
| `action.result` | Resultado de tool (nome + isError) |
| `constitution.persisted` | Ministro gravou constituição (via tool) |

Logs: linha JSON com chave `gabinete_audit` no stdout do `serve`.
Ring buffer em `host.kv` chave `audit:events` (últimos 500).

## Queries locais

```bash
# validar projeto
npm run validate

# turnos / playground
npm run dev
# disparar schedule em --dev (slug do agente dono):
# POST http://127.0.0.1:3100/donna/v1/dev/schedules/diario

# inspecionar última sessão
npx agent-sdk session get --file .agent-serve/traces/<sessionId>.ndjson
```

## Redaction

O hook redige chaves/valores que batem com `token|password|secret|authorization|cookie|cpf|cartão|card`.
Eval: `agents/harvey/evals/audit-redaction.eval.ts` (smoke de presença do hook + política documentada).

## O que NÃO logar

- Conteúdo de mensagens Slack/Gmail, corpos de e-mail, tokens, senhas.
- Dados de desempenho individual (Ouvidor/Mentor).
- Payload completo de tools — só nome + isError + metadados seguros.
