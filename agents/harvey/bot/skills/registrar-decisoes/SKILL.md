---
name: registrar-decisoes
description: >-
  Use when capturing confirmed delivery decisions into a living constitution: purpose, expected value, premises, dated decisions with sources — never inferences.
---

# Registrar Decisões

## Objetivo

Manter a constituição da entrega: propósito, valor esperado, premissas e
decisões confirmadas com data, autor, fonte e impacto.

## Valor esperado

- Memória institucional no lugar de "combinamos no Slack".
- Auditoria de por que o plano mudou.
- Base limpa para Porta-Voz e onboarding.

## Quando usar

- Decisão tomada em reunião/PR/Slack e confirmada.
- Mudança de premissa/escopo/arquitetura.
- Início de entrega (resumo inicial).

## Quando NÃO usar

- Inferir decisão de uma conversa ambígua.
- Curadoria ampla de docs → `curar-conhecimento`.
- Lições de incidente → Relator (depois pode promover decisão).

## Entradas

Texto da decisão, autor, data, fonte, impacto, subject da entrega.

## Método

1. Verifique se é decisão **confirmada** (não proposta).
2. Registre envelope: data, autor, decisão, justificativa, evidência, impacto.
3. Atualize premissas/valor se a decisão alterar.
4. Marque rascunho até approve humano para gravação persistente.
5. Liste o que fica obsoleto.
6. Para gravar de verdade, chame `persist_constitution` (estaciona em approve humano). Use `read_constitution` antes para versionar em cima do current.

## Saída específica

- `constitution_delta`
- `decision_record` (date, author, decision, rationale, source, impact)
- `obsolete_statements[]`
- `persistence` (`draft` | `approved`)

## Interdependências

- **Consulta:** Mestre (atas), Discovery, Guardião.
- **Alimenta:** Curar Conhecimento, Porta-Voz, Articulador, Jessica.

## Critérios de qualidade

- [ ] Fonte presente
- [ ] Sem inferência disfarçada
- [ ] Impacto descrito

## Anti-padrões

- "Decidimos X" sem quem/quando/fonte.
- Reescrever história para caber no resultado.

## Parar e pedir humano

- Persistência definitiva da constituição.
- Decisão que contradiz registro anterior sem sponsor.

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
