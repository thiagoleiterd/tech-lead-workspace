---
name: pedir-review
description: >-
  Draft a Slack message asking for PR review. Send only when the human
  explicitly asks to send in this same turn (channel + send verb). Otherwise
  leave a draft only.
---

# Pedir Review no Slack

## Objetivo

Mensagem curta pedindo review do PR — rascunho por padrão; envio só sob pedido
explícito.

## Pré-condição de rascunho

PR já existe (URL). Se não existir, use `abrir-pr` antes.

## Pré-condição de envio

No **mesmo turno**, o humano precisa:

1. Pedir o envio com verbo claro (“envie”, “manda”, “posta”), e
2. Indicar canal ou thread.

Não contam como autorização de envio: “aprovado”, “pode abrir o PR”, “lgtm”,
“ok o plano”.

## Método

1. Monte o rascunho: o quê mudou (1–2 linhas), link do PR, o que revisar, menções
   só se o humano pediu.
2. Mostre o rascunho.
3. Se **não** houver pedido de envio neste turno: pare no rascunho.
4. Se houver: envie **só** essa mensagem no destino indicado; confirme canal +
   timestamp/link se a tool devolver.

## Proibido

- Enviar sem pedido explícito neste turno.
- Criar canal ou DM nova.
- Expandir o pedido para outros canais “por garantia”.
