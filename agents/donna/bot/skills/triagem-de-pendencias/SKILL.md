---
name: triagem-de-pendencias
description: >-
  Use when scanning Slack (and Gmail if needed) for pending replies, commitments,
  and deadlines — grouping by urgency and required decision, without sending
  messages unless the human explicitly asks in the same turn.
---

# Triagem de Pendências

## Objetivo

Produzir um digest acionável: o que espera resposta, o que foi prometido, o que
venceu — com dono e próxima ação sugerida.

## Valor esperado

- Menos contexto perdido no Slack.
- Zero resposta automática em nome do Tech Lead.

## Quando usar

- “Tenho pendências?”, digest diário, follow-ups da semana.
- Pedido explícito para rascunhar respostas (ainda sem enviar).

## Quando NÃO usar

- Decisão estratégica / priorização → peer `harvey`.
- Riscos de entrega → peer `jessica` (via Harvey) ou Jessica direta.
- Incidente → Mike.

## Entradas

Slack (e Gmail se necessário); opt-out `DONNA_OPT_OUT_CHANNELS`.

## Método

1. Priorize pedidos reais sobre menções informativas.
2. Agrupe por urgência e decisão necessária.
3. Por item: pessoa/canal, assunto, prazo, próxima ação sugerida.
4. Sem pedido explícito de envio neste turno: só liste/rascunhe.
5. Decisões confirmadas → encaminhe ao Harvey (Ministro), não registre sozinha.

## Saída específica

- `pending[]` (who, where, subject, due, next_action)
- ou mensagem única se lista vazia

## Interdependências

- **Consulta:** Slack/Gmail.
- **Alimenta:** humano; Harvey (decisões); Mestre de Cerimônias (se for reunião).

## Critérios de qualidade

- [ ] Itens com dono/canal e próxima ação
- [ ] Sem envio espontâneo

## Anti-padrões

- Relatório formal para 2 pendências.
- Responder thread sem pedido explícito.

## Parar e pedir humano

Antes de qualquer `postMessage` / envio.

## Formato de resposta

Resposta direta. Se vazio: “Você não tem nenhuma pendência no Slack.”
