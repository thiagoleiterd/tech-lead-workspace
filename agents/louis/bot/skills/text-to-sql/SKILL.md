---
name: text-to-sql
description: >-
  Use when a product or Billing-domain metric needs SQL on Metabase.
  Always query RDContas - Follower only. Find a related table there for
  the ask. Emits and runs a single read-only SELECT. Never UPDATE, INSERT,
  DELETE, or DDL. Do not use for HTTP status, request rate, latency, or
  error rate — those go to Datadog.
---

# Text to SQL

Traduz uma pergunta de métrica de produto em **um** `SELECT` (ou `WITH … SELECT`)
e executa no Metabase com `run_metabase_query`.

## Banco (obrigatório)

**Só existe um banco nesta skill: `RDContas - Follower`.**

- Sempre use o `database_id` do **RDContas - Follower**.
- Nunca use Domain Payments, Domains Taxes, domains_billing, Event History
  nem qualquer outro banco do Metabase.
- Para o que a pessoa pediu, **procure no Follower** uma tabela (ou view)
  relacionada ao tema (receita, conta, assinatura, pagamento, invoice, etc.)
  e monte o `SELECT` em cima dela.
- Se não achar tabela adequada no Follower, diga isso e o que buscou. Não
  mude de banco.

**`database_id` do RDContas - Follower: `4`.**

Confirme com `select current_database()` se precisar.

## Proibido

Em hipótese alguma:

- `UPDATE`, `INSERT`, `DELETE`, `MERGE`
- `DROP`, `ALTER`, `TRUNCATE`, `CREATE`, `GRANT`, `COPY`
- mais de uma instrução (`;` no meio)
- `nextval` / `setval` ou qualquer função que grave
- apontar `database_id` de qualquer banco que não seja RDContas - Follower

Se a pessoa pedir para alterar, corrigir, inserir ou apagar dado: **recuse em
texto e não chame a tool**. O servidor também rejeita escrita antes da API;
não tente contornar.

Não use esta skill para status HTTP, requisições, latência ou taxa de erro.
Isso é Datadog, nas instructions do Louis.

## Método

1. Assuma **RDContas - Follower**.
2. Identifique o tema da pergunta e encontre a tabela/view relacionada no
   Follower (information_schema / inspeção leve, se precisar).
3. Escreva um único `SELECT`. Agregue (`count`, `sum`, datas) e limite linhas
   quando a pergunta não pedir detalhe (`LIMIT`).
4. Chame `run_metabase_query` com `database_id: 4` (Follower) e a `sql_query`.
5. Se voltar vazio, rode `select current_database()` e confira o nome da
   tabela antes de concluir que o dado não existe.
6. Responda com o número, o período, a tabela e a SQL executada.

## Forma da SQL

- Começa com `SELECT` ou `WITH`.
- Sem ponto e vírgula extra.
- Filtro de tempo explícito quando a pergunta tiver período ("este mês",
  "últimos 7 dias"). Se não houver período, use um padrão curto (7 dias) e
  declare isso.
