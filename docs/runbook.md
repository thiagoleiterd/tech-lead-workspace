# Runbook operacional — tech-lead-workspace

## Subir local

```bash
cd tech-lead-workspace
cp .env.example .env   # GitHub + Rollbar
npx agent-sdk login    # OAuth Cursor (já feito se whoami ok)
npm run validate
npm run info           # confira connections
npm run dev            # serve o diretório agents/
```

No primeiro `dev`/`run`, se aparecer **MCP authorization needed**, abra
[Integrações Cursor](https://cursor.com/dashboard/integrations) / o deeplink
e faça Connect em Slack, Gmail, Datadog, etc. Para Jira:
`npx agent-sdk mcp oauth jira`. Depois reinicie o serve.

Disparar schedules em `--dev` (não disparam sozinhos). Os paths usam o slug
do agente dono do schedule:

```bash
curl -X POST http://127.0.0.1:3100/donna/v1/dev/schedules/diario
curl -X POST http://127.0.0.1:3100/jessica/v1/dev/schedules/riscos
curl -X POST http://127.0.0.1:3100/harvey/v1/dev/schedules/porta-voz-semanal
curl -X POST http://127.0.0.1:3100/harvey/v1/dev/schedules/mestre-prep-reunioes
```

## Desligar automações

- Local: `agent-sdk serve --dir agents --no-schedules` ou delete/renomeie
  arquivos em `agents/*/bot/schedules/`.
- Hosted: remova os schedules no próximo deploy (deploy substitui a lista).
- Opt-out de canais da Donna: env `DONNA_OPT_OUT_CHANNELS` (CSV de IDs).

## Rotacionar tokens

| Segredo | Onde | Como |
|---------|------|------|
| Cursor login | `agent-sdk login` | Relogar; revogar chave antiga no dashboard |
| `GITHUB_PERSONAL_ACCESS_TOKEN` | `.env` / secret hosted | Gerar novo PAT read-only; atualizar env |
| `ROLLBAR_ACCESS_TOKEN` | `.env` / secret hosted | Rotacionar no Rollbar; atualizar env |
| OAuth Jira | `agent-sdk mcp oauth jira` | Reautorizar |
| OAuth account MCP | Cursor Integrations | Reconnect no dashboard |

Nunca coloque tokens em git, transcripts ou issues.

## Se um especialista alucinar

1. Pare de agir sobre a saída.
2. Peça refazer com fontes explícitas e sem inventar.
3. Compare com constituição (`read_constitution`) e fatos da Donna/Jessica.
4. Se persistir: desative a skill/subagente (instruções) e registre no Ministro como decisão.
5. Abra eval de regressão com o caso anonimizado.

## Checklist de incidente do próprio gabinete

- [ ] `npm run validate` ainda passa?
- [ ] `whoami` / login Cursor ok?
- [ ] Conectores críticos up? (`npm run info`)
- [ ] Schedules indesejados desligados?
- [ ] Houve write sem approve? (buscar `approval_resolved` / `constitution.persisted` em audit)
- [ ] Mensagem externa enviada? (não deveria — se sim, notificar stakeholders e rotacionar se houver vazamento)

## Escalation humano

1. Tech Lead dono do workspace (você).
2. Segurança / IT se houver vazamento de token ou dado pessoal.
3. Time de plataforma Cursor se for falha de hosting/MCP account.
