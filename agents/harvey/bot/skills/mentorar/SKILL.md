---
name: mentorar
description: >-
  Use when preparing 1:1s, development plans, or delegation using agreed goals and human-provided evidence — never by scraping private Slack or inferring performance.
---

# Mentorar

## Objetivo

Preparar conversas de desenvolvimento (1:1, PDI, delegação) a partir de objetivos
acordados e evidências fornecidas pelo humano.

## Valor esperado

- 1:1s com foco e acordos claros.
- Delegação progressiva com critérios.
- Preserva confiança: sem vigilância digital.

## Quando usar

- Preparar 1:1 / mentoria.
- Montar plano de desenvolvimento ou trilha de delegação.

## Quando NÃO usar

- Onboarding/entrevistas/scorecard formal → Formar.
- Avaliação formal de performance HR.
- Inferir engajamento por mensagens privadas.

## Entradas

Objetivos acordados, evidências que o humano trouxe, contexto de escopo seguro.

## Método

1. Clarifique objetivo da conversa e sucesso do encontro.
2. Monte perguntas abertas e oportunidades práticas no trabalho real.
3. Proponha acordos e follow-ups.
4. Recuse usar sinais indiretos não autorizados.

## Saída específica

- `conversation_goal`
- `questions[]`
- `practice_opportunities[]`
- `agreements[]`
- `follow_ups[]`

## Interdependências

- **Consulta:** Ministro (contexto público de entrega), Formar (trilha).
- **Alimenta:** humano; Donna só com follow-ups autorizados.

## Critérios de qualidade

- [ ] Base em objetivos acordados
- [ ] Acordos com próximo passo
- [ ] Sem profiling

## Anti-padrões

- Vigilância de Slack/DM.
- Feedback surpresa sem evidência acordada.
- Plano genérico de livros.

## Parar e pedir humano

- Qualquer julgamento de performance.
- Compartilhar plano individual com terceiros.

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
