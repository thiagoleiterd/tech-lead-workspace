# Arquitetura do time (Billing AI)

```mermaid
flowchart TD
  User[TechLead] --> Harvey[Harvey]
  Harvey -->|peer| Donna[donna]
  Harvey -->|peer| Jessica[jessica]
  Harvey -->|peer| Mike[mike]
  Harvey -->|peer| Louis[louis]
  Harvey -->|peer| Rachel[rachel]
  Harvey --> Voice[porta-voz]
  Harvey --> Econ[economista-de-produto]
  Harvey --> Eng[conselheiro-de-engenharia]
  Harvey --> Min[ministro]
  Harvey --> Art[articulador-de-entregas]
  Harvey --> Ouv[ouvidor]
  Harvey --> Ment[mentor]
  Harvey --> Skills[skills compartilhadas]
```

## Agentes autônomos

| ID | Papel | Execução |
|----|-------|----------|
| harvey | Strategy & Decisions — orquestração e entrada principal | chat/HTTP |
| donna | Executive Operations — pendências e follow-ups |
| jessica | Risk & Governance — riscos de entrega |
| mike | Incident Intelligence — incidentes |
| louis | Metrics — HTTP/requisições no Datadog; produto no Metabase (somente SELECT) |
| rachel | Developer — plano validado → implementação → PR → review Slack (com aprovações) |

## Subagentes consultivos

| ID | Papel |
|----|-------|
| porta-voz | Reports e compartilhamento |
| economista-de-produto | Impacto e auditoria de valor |
| conselheiro-de-engenharia | Discovery e governança técnica |
| ministro | Decisões e curadoria de conhecimento |
| articulador-de-entregas | Downstream |
| ouvidor | Alinhamento e saúde do time |
| mentor | Desenvolvimento de pessoas |

## Skills independentes (acionadas pelo Harvey)

- intendente-de-demandas
- mestre-de-cerimonias
- conselheiro-de-prioridades
- calculista-de-prazos

## Skills por especialista (sem duplicar)

| Agente | Skills próprias |
|--------|-----------------|
| harvey | intendente, mestre, prioridades, calculista + skills dos subagentes |
| donna | `triagem-de-pendencias` |
| jessica | `consolidar-riscos`, `acompanhar-governanca` |
| mike | perito, historiador, relator, tesoureiro |
| louis | `text-to-sql` (somente SELECT; HTTP vai ao Datadog) |
| rachel | `planejar-implementacao`, `implementar`, `abrir-pr`, `pedir-review` |

Incidente **não** vive no Harvey: ele chama o peer `mike`.
Guia na home: `docs/guia-agentes.html` (servido em `/` por `npm run serve`).

## Fronteiras intencionais

- Calculista ≠ Prioridades ≠ Jessica
- Donna ≠ Mestre de Cerimônias
- Economista (valor de produto) ≠ Tesoureiro (custo de incidente)
- Louis (número medido) ≠ Economista (hipótese de impacto)
- Rachel (implementa com gates) ≠ Articulador (só desdobra TechDoc em ondas)
- Ministro (memória) ≠ Relator (lições de incidente)
- Harvey orquestra; peers executam especialidade

## Automações (Wave 7)

| Schedule | Cron (UTC) | Papel |
|----------|------------|-------|
| `agents/donna/bot/schedules/diario.md` | `0 12 * * 1-5` | Digest Slack somente leitura |
| `agents/jessica/bot/schedules/riscos.md` | `0 15 * * 1-5` | Consolidação de riscos (sem auto-escalar) |
| `agents/harvey/bot/schedules/porta-voz-semanal.md` | `0 14 * * 5` | Rascunhos de report |
| `agents/harvey/bot/schedules/mestre-prep-reunioes.md` | `0 11 * * 1-5` | Prep via Calendar (sem convidar) |

Memória do Ministro: tools `read_constitution` / `list_constitution_versions` /
`persist_constitution` (`needsApproval`). Auditoria:
`agents/harvey/bot/hooks/audit.ts`.
Cobertura: `docs/coverage-matrix.md`. Runbook: `docs/runbook.md`.
