---
name: planejar-implementacao
description: >-
  Use when a coding or project-doc request arrives: understand the problem,
  inspect local checkouts under ~/rdstation (saas-internal, billing-library,
  …), and produce an implementation plan. Stop and ask for human validation
  before any code write, commit, branch, PR, or Slack send. Never propose
  /tmp as a deliverable path.
---

# Planejar Implementação

## Objetivo

Entregar um plano validável: o que muda, **em qual repo**, por quê, o que não
entra, e como saber que está pronto — **sem implementar**.

## Quando usar

- Pedido de feature, bugfix, refactor, spike com código ou doc de projeto.
- Harvey (ou o humano) encaminhou uma implementação.

## Quando NÃO usar

- Só dúvida de arquitetura / prioridade → `harvey`.
- Já existe plano aprovado neste chat e o pedido é “implemente” → `implementar`.
- Pedido é só abrir PR ou só mandar Slack → `abrir-pr` / `pedir-review`.

## Método

1. Releia o pedido e o critério de sucesso.
2. Inspecione em **leitura** os checkouts locais relevantes (`saas-internal`,
   `billing-library`, etc.) e o GitHub se precisar.
3. Monte o plano com:
   - Problema em uma frase
   - Repo(s) alvo (paths sob `~/rdstation`)
   - Abordagem
   - Arquivos / módulos tocados (lista)
   - Onde entram docs (path no repo) — se ambíguo, **pergunte**
   - Fora de escopo
   - Riscos / dependências
   - Critério de pronto / como testar
4. **Pare.** Peça validação explícita. Não chame tools de escrita.
5. Deixe claro que commit/push/PR só acontecem depois, com pedido explícito.

## Saída

Plano curto + pergunta: “Posso implementar neste escopo (só working tree, sem
commit/PR)?”
