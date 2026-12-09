---
name: auditar-valor
description: >-
  Use when checking after delivery or rollout whether expected business outcomes happened, comparing baseline/target/result, or feeding learnings back into planning and impact hypotheses.
---

# Auditar Valor

## Objetivo

Verificar se a entrega gerou o resultado esperado e transformar o delta entre
hipótese e realidade em aprendizado acionável.

## Valor esperado

- Fecha o ciclo: prometemos → medimos → aprendemos.
- Impede celebrar "código no ar" como sucesso de negócio.
- Recalibra Calculista e Projetar Impacto com evidência.

## Quando usar

- Após janela de medição acordada.
- Pedido de post-mortem de valor / "valeu a pena?".
- Antes de expandir ou matar a solução.

## Quando NÃO usar

- Ainda na hipótese pré-build → `projetar-impacto`.
- Gate técnico de prontidão → `inspetor-de-entregas`.
- Custo de incidente → Tesoureiro.

## Entradas

Hipótese/baseline do Projetar Impacto, escopo realmente entregue, janela,
dados observados (ou ausência explícita).

## Método

1. Recupere meta, baseline, guardrails e janela.
2. Compare resultado; separe efeito da entrega vs sazonalidade/outros.
3. Avalie confiança da medição (amostra, instrumentação, confundidores).
4. Recomende: manter / ajustar / expandir / interromper.
5. Registre aprendizados para Ministro, Calculista e Projetar Impacto.

## Saída específica

- `expected_vs_actual`
- `guardrail_status`
- `measurement_confidence`
- `side_effects[]`
- `decision_recommendation`
- `learnings_for_planning[]`

## Interdependências

- **Consulta:** Jessica (efeitos adversos), Calculista (previsto vs realizado), Porta-Voz (comunicação).
- **Alimenta:** Projetar Impacto, Calculista, Prioridades, Conselheiro, Ministro.

## Critérios de qualidade

- [ ] Compara com a hipótese original (não muda o gol)
- [ ] Confiança da medição explícita
- [ ] Recomendação de continuidade clara

## Anti-padrões

- Declarar sucesso só por deploy.
- Trocar a métrica depois do resultado.
- Ignorar guardrails que pioraram.

## Parar e pedir humano

- Recomendação de expandir/interromper com impacto material.
- Dados inconclusivos usados como certeza.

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
