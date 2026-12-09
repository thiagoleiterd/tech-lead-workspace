---
name: compartilhar-conhecimento
description: >-
  Use when packaging approved decisions or learnings into a Tech Talk, short RFC, onboarding note, or alliance-facing knowledge share; not for routine status reports.
---

# Compartilhar Conhecimento

## Objetivo

Converter decisões e aprendizados aprovados em material que outros times
consigam reutilizar — sem transformar rumor em doutrina.

## Valor esperado

- Escala conhecimento além da cabeça do Tech Lead.
- Acelera onboarding e alinhamento com alianças.
- Documenta o "porquê" das decisões de Billing.

## Quando usar

- Pedido de Tech Talk, RFC resumida, comunicado técnico, guia de onboarding.
- Pós-entrega ou pós-incidente com lição aprovada para compartilhar.

## Quando NÃO usar

- Status operacional → `produzir-reports`.
- Constituição viva da entrega → `registrar-decisoes`.
- Dados de pessoas/retros → Ouvidor (não compartilhar).

## Entradas

Decisão/aprendizado aprovado, audiência, formato desejado, restrições de
sigilo.

## Método

1. Extraia a mensagem principal e o problema que motivou a decisão.
2. Conte contexto mínimo, alternativa descartada e trade-off.
3. Adapte tom/formato à audiência.
4. Liste referências e o que NÃO está coberto.
5. Marque draft + necessidade de review.

## Saída específica

- `format` (talk | rfc | onboarding | note)
- `audience`
- `key_message`
- `narrative_outline[]`
- `references[]`
- `out_of_scope[]`
- `review_required` (true)

## Interdependências

- **Consulta:** Ministro, Relator (lições), Guardião (visão).
- **Alimenta:** Porta-Voz / publicação humana.

## Critérios de qualidade

- [ ] Parte só de decisões/fatos aprovados
- [ ] Trade-off explícito
- [ ] Sem dados sensíveis de pessoas ou clientes

## Anti-padrões

- Contar história heróica sem trade-off.
- Generalizar um caso local como padrão universal sem evidência.

## Parar e pedir humano

- Conteúdo que represente a organização publicamente.
- Inclusão de métricas ou clientes identificáveis.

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
