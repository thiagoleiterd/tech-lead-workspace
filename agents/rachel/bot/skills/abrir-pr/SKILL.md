---
name: abrir-pr
description: >-
  Use only after the human explicitly approved opening a PR for the finished
  implementation. Create branch, push commits if needed, open the pull request.
  Do not merge. Do not send Slack — that is pedir-review with its own approval.
---

# Abrir PR

## Pré-condição

Aprovação explícita neste chat para publicar (ex.: “pode abrir o PR”, “cria a
branch e o PR”). Aprovação do plano ou “ok” genérico **não** basta.

## Objetivo

Branch + pull request revisáveis, com summary e test plan. Sem merge.

## Método

1. Confirme repo, branch base e nome da branch (pergunte se faltar).
2. Crie a branch a partir da base acordada.
3. Garanta os commits da implementação aprovada.
4. Abra o PR com:
   - título claro
   - summary (o quê / por quê)
   - test plan
   - link de contexto se houver (issue, doc)
5. Devolva a URL do PR.
6. Rascunhe (não envie) um pedido de review e ofereça `pedir-review`.

## Proibido

- Merge, approve review, force-push em main/master.
- Enviar Slack nesta skill.
- Alargar escopo no mesmo PR sem novo plano.

## Saída

URL do PR + rascunho curto de review + “Quer que eu envie o pedido no Slack?
Diga o canal e ‘envie’.”
