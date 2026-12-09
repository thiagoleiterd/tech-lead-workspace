# tech-lead-workspace

Billing AI: agentes e skills para amplificar o trabalho de Tech Lead em Billing
(estratégia, operação, riscos, incidentes, comunicação e pessoas).

## Arquitetura

| Agente | Foco | Path |
|--------|------|------|
| **HARVEY** | Strategy & Decisions (entrada principal) | `agents/harvey` |
| **DONNA** | Executive Operations | `agents/donna` |
| **JESSICA** | Risk & Governance | `agents/jessica` |
| **MIKE** | Incident Intelligence | `agents/mike` |
| **LOUIS** | Metrics (Datadog para HTTP; Metabase só SELECT) | `agents/louis` |
| **RACHEL** | Developer (plano → código → PR → review Slack) | `agents/rachel` |

- **Subagentes consultivos:** `agents/harvey/bot/subagents/`
- **Skills:** `agents/<agente>/bot/skills/`
- **Schedules:** pertencem ao agente responsável (dev: disparo manual)
- **Contrato comum:** `docs/contract.md` + schema no Harvey

Decisões e julgamento humano permanecem com o Tech Lead. O time coleta,
organiza, analisa e prepara; não publica nem age de forma irreversível sem
aprovação.

## Quando usar cada um

Abra o painel após `npm run serve`: [http://127.0.0.1:3100/](http://127.0.0.1:3100/)
(`docs/guia-agentes.html`). Chat com anexos, agentes, skills e rotinas.
Pedido misto → Harvey; Slack → Donna; riscos → Jessica; incidente → Mike; métrica → Louis; implementação → Rachel.

## Como rodar

```bash
cd tech-lead-workspace
npm run check
npm run validate
npm run info
npm run serve   # home com guia em :3100 (SDK interno em :3101)
# npm run serve:raw  # índice técnico puro do Agent SDK
npm run dev
```

Evals:

```bash
npm run eval -- --list
# execução completa requer credencial Cursor
```

## Documentação

- [Arquitetura](docs/architecture.md)
- [Contrato entre especialistas](docs/contract.md)
- [Segurança](docs/security.md)
- [Conectores](docs/connectors.md)
- [Observabilidade](docs/observability.md)
- [Runbook](docs/runbook.md)
- [Matriz de cobertura](docs/coverage-matrix.md)
- [Como escrever skills](docs/skill-authoring.md)
- Story mapping (origem): `saas-internal/docs/plans/2026-12-07-gabinete-tech-lead-story-mapping.md`

## Conectores MCP

Ver [docs/connectors.md](docs/connectors.md).

```bash
cp .env.example .env
npx agent-sdk login
npm run validate
npm run info
```

Se o serve pedir **MCP authorization needed**, Connect no dashboard Cursor e reinicie.
