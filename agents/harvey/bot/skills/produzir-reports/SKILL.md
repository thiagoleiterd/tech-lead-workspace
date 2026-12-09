---
name: produzir-reports
description: >-
  Use when the same facts must become a status report for team, Team Lead, management, directors, or external audiences; when adapting detail level or decision requests by stakeholder.
---

# Produzir Reports

## Objetivo

Traduzir um conjunto único de fatos em comunicação adequada à audiência,
destacando resultado, risco, decisão necessária e prazo — sem distorcer a
verdade.

## Valor esperado

- Uma fonte de fatos, várias narrativas de detalhe (não várias verdades).
- Liderança recebe o que precisa decidir; o time recebe o que precisa executar.
- Reduz risco de vazar detalhe interno em audiência externa.

## Quando usar

- Status semanal/mensal, highlight, update de entrega, comunicação de risco.
- Pedido "versão para diretoria / para o time / para fora".

## Quando NÃO usar

- Material didático/Tech Talk/RFC → `compartilhar-conhecimento`.
- Só listar pendências pessoais → Donna.
- Auditar se o valor de negócio ocorreu → `auditar-valor`.

## Entradas

Fatos aprovados (ou explicitamente provisórios), audiência, decisão pedida (se
houver), prazo, riscos conhecidos. Sem fatos: pare.

## Método

1. Fixe a lista de fatos; marque provisórios.
2. Escolha template da audiência (time / TL / gerência / diretoria / externo).
3. Destaque: progresso, bloqueios, risco, decisão necessária, próximo marco.
4. Para externo: remova IDs internos, nomes sensíveis, números não autorizados.
5. Peça approve humano antes de qualquer envio.

## Saída específica

- `audience`
- `headline`
- `facts_used[]`
- `progress`
- `risks[]`
- `decision_needed` (ou null)
- `ask` / `next_milestone`
- `sensitivity` (`internal` | `restricted` | `external_draft`)

## Interdependências

- **Consulta:** Ministro, Jessica, Calculista, Economista (impacto e auditoria).
- **Alimenta:** stakeholders; rascunhos para envio humano.

## Critérios de qualidade

- [ ] Mesmos fatos em todas as versões
- [ ] Decisão necessária explícita ou "nenhuma"
- [ ] Externo sem detalhe interno indevido
- [ ] Sem inventar métrica

## Anti-padrões

- Relatório "verde" escondendo risco.
- Trocar fatos entre audiências.
- Misturar opinião como fato.

## Parar e pedir humano

- Qualquer versão externa ou com número financeiro/regulatório.
- Ambiguidade sobre o que pode ser compartilhado.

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
