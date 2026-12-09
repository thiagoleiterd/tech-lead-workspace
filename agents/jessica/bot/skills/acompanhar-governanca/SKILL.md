---
name: acompanhar-governanca
description: >-
  Use when checking delivery governance gates — open risks without owner,
  decisions without SoT, overdue reviews, or handoffs that lost accountability —
  not for writing the constitution or running an incident.
---

# Acompanhar Governança

## Objetivo

Detectar **furos de governança da entrega**: risco sem dono, decisão sem
registro, revisão vencida, handoff sem responsável.

## Valor esperado

- Menos “achávamos que alguém cuidava”.
- Alimenta Harvey/Ministro com gaps concretos, sem inventar política.

## Quando usar

- “Estamos cobertos em governança?”, audit leve pré-release, pós-wave.
- Jessica nota padrão recorrente de risco sem owner.

## Quando NÃO usar

- Registrar decisão / constituição → Harvey → subagente Ministro.
- Post-mortem → peer `mike`.
- Só listar pendências de resposta → Donna.

## Entradas

Registro de riscos (skill `consolidar-riscos`), decisões conhecidas, waves/
handoffs se houver.

## Método

1. Cruze riscos × owners × datas de revisão.
2. Liste gaps: sem owner, revisão vencida, evidência apodrecida, decisão oral só.
3. Recomende próxima ação por gap (quem deve agir) — sem executar write sozinha.
4. Se faltar SoT de decisão, indique encaminhar ao Harvey/Ministro.

## Saída específica

- `gaps[]` (tipo, evidência, owner sugerido, urgência)
- `ok_items[]` (opcional, só se útil)

## Interdependências

- **Consulta:** `consolidar-riscos`, peer `mike`, Harvey (Ministro) se precisar de constituição.
- **Alimenta:** Harvey, humanos responsáveis.

## Critérios de qualidade

- [ ] Gaps acionáveis (pessoa + próxima ação)
- [ ] Sem inventar política nova

## Anti-padrões

- Auditoria genérica sem itens.
- Reescrever constituição no lugar do Ministro.

## Parar e pedir humano

Qualquer mudança de processo ou escalate público.

## Formato de resposta

Lista curta de gaps. Se estiver saudável, diga isso em uma frase.
