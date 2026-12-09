---
name: implementar
description: >-
  Use only after the human approved the implementation plan in this chat.
  Apply the code changes in scope. Do not create branch/PR or send Slack here —
  those need later explicit approvals via abrir-pr and pedir-review.
---

# Implementar

## Pré-condição

Plano de `planejar-implementacao` **aprovado neste chat**. Sem isso, volte ao
plano. Não invente aprovação.

## Objetivo

Materializar só o escopo aprovado: diffs claros, testes ou passos de verificação
quando couber.

## Quando NÃO usar

- Plano ainda não validado.
- Humano pediu “abre o PR” sem implementação feita → resuma o que falta ou use
  `abrir-pr` só se o código já estiver pronto e aprovado para publicar.
- Pedido de merge / deploy / force-push → recuse.

## Método

1. Confirme em uma linha o escopo aprovado.
2. Altere só o que o plano autorizou.
3. Se descobrir trabalho fora do plano: **pare**, proponha adendo, peça nova
   validação.
4. Ao terminar: resumo do que mudou, como testar, e pergunte se pode seguir para
   branch/PR (`abrir-pr`). **Não** abra PR nesta skill.

## Saída

Resumo da implementação + “Posso criar a branch e abrir o PR?”
