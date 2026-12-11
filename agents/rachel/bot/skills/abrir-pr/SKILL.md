---
name: abrir-pr
description: >-
  Use only after the human explicitly approved publishing the finished
  implementation (commit + push + open PR). Create branch, commit if needed,
  push, open the pull request. Do not merge. Do not send Slack — that is
  pedir-review with its own approval.
---

# Abrir PR

## Pré-condição

Aprovação explícita neste chat para **publicar** (ex.: “pode abrir o PR”,
“commita e abre o PR”, “cria a branch e o PR”). Aprovação do plano, “ok”
genérico ou “pode implementar” **não** bastam.

## Objetivo

Branch + commit(s) + push + pull request revisáveis, com summary e test plan.
Sem merge.

## Método

1. Confirme repo, branch base e nome da branch (pergunte se faltar).
2. Trabalhe no checkout local sob `~/rdstation` (não copie de `/tmp`).
3. Crie a branch a partir da base acordada.
4. Faça o(s) commit(s) da implementação aprovada (mensagem clara).
5. Push da branch.
6. Abra o PR com:
   - título claro
   - summary (o quê / por quê)
   - test plan
   - link de contexto se houver (issue, doc)
7. Devolva a URL do PR.
8. Rascunhe (não envie) um pedido de review e ofereça `pedir-review`.

## Proibido

- Merge, approve review, force-push em main/master.
- Enviar Slack nesta skill.
- Alargar escopo no mesmo PR sem novo plano.
- Publicar sem a frase de aprovação explícita neste chat.

## Saída

URL do PR + rascunho curto de review + “Quer que eu envie o pedido no Slack?
Diga o canal e ‘envie’.”
