# Matriz de cobertura — portfólio vs implementação

Fonte: `saas-internal/docs/plans/2026-12-07-gabinete-tech-lead.md`

| Capacidade | Tipo | Artefato | Status |
|------------|------|----------|--------|
| Harvey | agente raiz | `agents/harvey` | ok |
| Intendente de Demandas | skill | `agents/harvey/bot/skills/intendente-de-demandas` | ok |
| Donna | agente autônomo + schedule | `agents/donna`, `bot/schedules/diario.md` | ok |
| Porta-Voz | subagente + skills + schedule | `porta-voz`, `produzir-reports`, `compartilhar-conhecimento`, `porta-voz-semanal.md` | ok |
| Calculista de Prazos | skill | `calculista-de-prazos` | ok |
| Economista de Produto | subagente + skills | `economista-de-produto`, `projetar-impacto`, `auditar-valor` | ok |
| Conselheiro de Prioridades | skill | `conselheiro-de-prioridades` | ok |
| Conselheiro de Engenharia | subagente + skills | discovery/cartógrafo/guardião/inspetor | ok |
| Mestre de Cerimônias | skill + schedule | `mestre-de-cerimonias`, `mestre-prep-reunioes.md` | ok |
| Cartógrafo / Guardião / Inspetor | skills | respectivos dirs no Harvey | ok |
| Ministro | subagente + tools | `ministro`, `persist_constitution` (+ read/list) | ok |
| Articulador de Entregas | subagente + skill | `articulador-de-entregas`, `estruturar-downstream` | ok |
| Ouvidor | subagente + skills | `ouvidor`, `diplomacia-do-quarteto`, `escuta-do-time` | ok |
| Jessica | agente autônomo + skills + schedule | `agents/jessica`, `consolidar-riscos`, `acompanhar-governanca`, `riscos.md` | ok |
| Mike | agente autônomo + skills | `agents/mike` (dono exclusivo das skills de incidente) | ok |
| Louis | agente autônomo + skill | `agents/louis`, `text-to-sql` (SELECT only; Datadog para HTTP) | ok |
| Rachel | agente autônomo + skills | `agents/rachel` (plano → impl → PR → review Slack com gates) | ok |
| Perito / Relator / Historiador / Tesoureiro | skills | **somente** `agents/mike` | ok |
| Triagem de pendências | skill | `agents/donna/bot/skills/triagem-de-pendencias` | ok |
| Guia na home | doc + serve wrapper | `docs/guia-agentes.html`, `scripts/serve.mjs` | ok |
| Mentor | subagente + skills | `mentor`, `mentorar`, `formar` | ok |
| Auditoria | hook + docs | `agents/harvey/bot/hooks/audit.ts`, `docs/observability.md` | ok |
| Runbook | doc | `docs/runbook.md` | ok |

## Dependências sem ciclos indesejados

- Calculista ≠ Prioridades ≠ Jessica (fronteiras mantidas nas skills).
- Donna ≠ Mestre (digest vs prep de reunião).
- Economista ≠ Tesoureiro.
- Ministro (decisões) ≠ Relator (lições de incidente).
- Schedules só leem/rascunham; writes sensíveis passam por `needsApproval`.

## Backlog residual (fora desta entrega)

- Hillclimb contínuo com sessões reais.
- Conectores de escrita Jira além de rascunho aprovado (Slack: envio sob pedido explícito já liberado).
- Integração financeira real do Tesoureiro.
- Autonomia plena Ouvidor/Mentor sobre dados de pessoas.
- Conectar no dashboard Cursor os MCPs ainda em “Connect”.
