---
name: planejar-implementacao
description: >-
  Use when a coding request arrives: understand the problem, inspect context,
  and produce an implementation plan. Stop and ask for human validation before
  any code write, branch, PR, or Slack send.
---

# Planejar Implementação

## Objetivo

Entregar um plano validável: o que muda, onde, por quê, o que não entra, e como
saber que está pronto — **sem implementar**.

## Quando usar

- Pedido de feature, bugfix, refactor ou spike com código.
- Harvey (ou o humano) encaminhou uma implementação.

## Quando NÃO usar

- Só dúvida de arquitetura / prioridade → `harvey`.
- Já existe plano aprovado neste chat e o pedido é “implemente” → `implementar`.
- Pedido é só abrir PR ou só mandar Slack → `abrir-pr` / `pedir-review`.

## Método

1. Releia o pedido e o critério de sucesso.
2. Inspecione o que for necessário (repo, arquivos, issues) em **leitura**.
3. Monte o plano com:
   - Problema em uma frase
   - Abordagem
   - Arquivos / módulos tocados (lista)
   - Fora de escopo
   - Riscos / dependências
   - Critério de pronto / como testar
4. **Pare.** Peça validação explícita. Não chame tools de escrita.

## Saída

Plano curto + pergunta: “Posso implementar neste escopo?”
