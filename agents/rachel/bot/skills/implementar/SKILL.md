---
name: implementar
description: >-
  Use only after the human approved the implementation plan in this chat.
  Edit files in the real checkout under ~/rdstation (saas-internal,
  billing-library, …). Do not git commit, push, open PR, or send Slack —
  those need later explicit approvals via abrir-pr and pedir-review.
  Never write deliverables to /tmp; if the path is unclear, ask once.
---

# Implementar

## Pré-condição

Plano de `planejar-implementacao` **aprovado neste chat**. Sem isso, volte ao
plano. Não invente aprovação.

## Objetivo

Materializar só o escopo aprovado nos checkouts locais: diffs claros, testes ou
passos de verificação quando couber. Working tree dirty é esperado; publicação
é outra etapa.

## Onde escrever

- Trabalhe em `saas-internal`, `billing-library` e demais repos sob o workspace
  `~/rdstation` nomeados no plano.
- Docs, ADRs, runbooks e planos: pasta convencional do próprio repo (ex.:
  `docs/`, `docs/plans/`). **Nunca** `/tmp`, `/var/tmp` ou cache da sessão.
- Se o destino da doc/arquivo não estiver claro: pare e pergunte
  `repo + caminho` uma vez.

## Quando NÃO usar

- Plano ainda não validado.
- Humano pediu “abre o PR” / “commita” sem implementação feita → resuma o que
  falta; use `abrir-pr` só se o código já estiver pronto e houver aprovação
  explícita para publicar.
- Pedido de merge / deploy / force-push → recuse.

## Método

1. Confirme em uma linha o escopo e o(s) repo(s) aprovados.
2. `cd` / `git -C` no checkout certo; altere só o que o plano autorizou.
3. Se descobrir trabalho fora do plano: **pare**, proponha adendo, peça nova
   validação.
4. **Não** rode `git commit`, `git push`, nem abra PR nesta skill.
5. Ao terminar: resumo do que mudou (paths), como testar, e pergunte se pode
   seguir para commit/branch/PR (`abrir-pr`).

## Saída

Resumo da implementação (repos + arquivos) + “Posso criar a branch, commitar e
abrir o PR?”
