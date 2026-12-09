---
name: projetar-impacto
description: >-
  Use when identifying which product or business metrics a delivery may move, defining baselines/guardrails/instrumentation, or framing value hypotheses before prioritization or TechDoc.
---

# Projetar Impacto

## Objetivo

Explicitar **quais ponteiros de produto/negócio** a entrega pode afetar, por
qual mecanismo, com quais guardrails e como medir — antes de comprometer o
time.

## Valor esperado

- Priorização deixa de ser opinião e passa a ter hipótese mensurável.
- Evita entregar software sem instrumentação.
- Alimenta Auditoria de Valor e reports com a mesma árvore de métricas.
- Superfície típica Billing: receita, margem, inadimplência, churn, falhas de
  cobrança, conformidade fiscal, custo operacional, tickets, tempo de ciclo.

## Quando usar

- Após briefing do Intendente, antes ou durante discovery.
- Pedido "o que isso mexe no negócio?".
- Preparar OKRs/hipótese de valor do TechDoc.

## Quando NÃO usar

- Medir resultado depois do rollout → `auditar-valor`.
- Estimar custo de incidente → peer `mike` (`tesoureiro-de-incidentes`).
- Só prazo/esforço → `calculista-de-prazos`.

## Entradas

Problema qualificado, público afetado, objetivo de negócio, dados/baseline se
houver.

## Método

1. Escolha 1 indicador principal (norte).
2. Modele mecanismo: entrega → comportamento/sistema → métrica.
3. Liste direcionadores, antecedentes, resultados e **guardrails** (o que não
   pode piorar).
4. Defina baseline, segmento, janela e instrumentação faltante.
5. Liste efeitos adversos e confiança da hipótese (correlação ≠ causalidade).

## Saída específica

- `primary_metric`
- `metric_tree` (drivers, leading, lagging, guardrails)
- `mechanism`
- `baseline` / `target` / `window` / `segment`
- `instrumentation_gaps[]`
- `adverse_effects[]`
- `causality_note`

## Interdependências

- **Consulta:** Conselheiro (mecanismo da solução), Cartógrafo (fontes de dado), Jessica (guardrails), Tesoureiro (perdas históricas).
- **Alimenta:** Prioridades, Calculista, Porta-Voz, Auditar Valor.

## Critérios de qualidade

- [ ] Um norte claro
- [ ] Mecanismo escrito
- [ ] Guardrails presentes
- [ ] Instrumentação ou gap explícito
- [ ] Hipótese ≠ promessa

## Anti-padrões

- Lista de métricas vanity sem mecanismo.
- Afirmar que "vai aumentar receita" sem caminho causal.
- Esquecer guardrails (ex.: conformidade, erro de cobrança).

## Parar e pedir humano

- Meta numérica que vire compromisso público/executivo.
- Uso de dados financeiros sem fonte autorizada.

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
