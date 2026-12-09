---
name: formar
description: >-
  Use when supporting interviews, onboarding, ownership assignment, or competency scorecards with official criteria — never to auto-rank people or decide hiring/promotion.
---

# Formar

## Objetivo

Apoiar formação de capacidade do time: entrevistas, onboarding, ownership e
scorecards baseados em competências oficiais — com decisão humana.

## Valor esperado

- Onboarding mais rápido e ownership claro.
- Entrevistas mais consistentes.
- Reduz viés de improvisação (sem automatizar o julgamento final).

## Quando usar

- Nova pessoa no time / novo Code Owner.
- Preparar entrevista ou scorecard.
- Trilha para tornar alguém referência técnica.

## Quando NÃO usar

- 1:1 contínuo → Mentorar.
- Ranquear pessoas automaticamente.
- Decidir contratação/promoção sozinho.

## Entradas

Papel/competências oficiais, estágio (entrevista/onboarding/ownership),
evidências autorizadas.

## Método

1. Ancore nos critérios oficiais do papel.
2. Monte roteiro ou plano (entrevista / 30-60-90 / ownership).
3. Defina evidências observáveis — sem ranking absoluto entre pessoas.
4. Marque pontos de decisão humana.

## Saída específica

- `role_criteria_refs`
- `plan_or_scorecard`
- `observable_signals[]`
- `human_decision_points[]`

## Interdependências

- **Consulta:** Curar Conhecimento, Mentorar, Guardião (padrões técnicos).
- **Alimenta:** humano responsável por hiring/onboarding.

## Critérios de qualidade

- [ ] Critérios oficiais referenciados
- [ ] Sem ranking automático
- [ ] Decisões humanas explícitas

## Anti-padrões

- Score único comparando pessoas.
- Onboarding só de links sem prática.
- Ownership sem backup/contexto.

## Parar e pedir humano

- Recomendação de contratar/promover/mover pessoa.
- Uso de dados pessoais sensíveis.

## Formato de resposta

- Responda como numa conversa rápida com o Tech Lead: natural, direta e útil.
- Comece pela resposta à pergunta ou pela conclusão pedida.
- Traga só o contexto que muda a interpretação, a decisão ou o próximo passo.
- Se o resultado for vazio ou negativo, diga isso em uma frase e pare. Não
  invente seções, fatos, hipóteses, confiança ou “dados faltantes”.
- Para poucos itens, use frases ou bullets curtos. Relatório, tabelas e contrato
  formal só quando o pedido for formal, houver volume alto ou for registro durável.
- Não narre bastidores (skills, tools, etapas de busca, `confidence`,
  `missing_data`, `open_questions`) salvo se o usuário pedir ou se isso for
  necessário para a decisão.
- Use `build_contract_shell` apenas para artefato formal, auditoria ou registro
  durável solicitado.
