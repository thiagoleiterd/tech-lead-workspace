---
name: curar-conhecimento
description: >-
  Use when indexing sources of truth, finding outdated or duplicated docs, or pointing knowledge gaps that block team autonomy.
---

# Curar Conhecimento

## Objetivo

Tornar o conhecimento do time encontrável: fontes da verdade, duplicatas,
docs velhos e lacunas — sugerindo atualização, não reescrevendo tudo.

## Valor esperado

- Menos dependência do Tech Lead como wiki ambulante.
- Reduz decisões em cima de doc errado.
- Complementa o Ministro (decisões) com o mapa do conhecimento.

## Quando usar

- "Onde está a fonte da verdade de X?"
- Onboarding travado por docs ruins.
- Pós-entrega: consolidar referências.

## Quando NÃO usar

- Registrar uma decisão pontual → Registrar Decisões.
- Produzir Tech Talk → Compartilhar Conhecimento.

## Entradas

Tema/domínio, candidatos a docs, restrições de acesso.

## Método

1. Liste candidatos e classifique: SoT / espelho / obsoleto / duplicata / lacuna.
2. Recomende doc canônico por tema.
3. Sugira PRs/atualizações mínimas.
4. Não copie conteúdo sensível desnecessariamente.

## Saída específica

- `index[]` (topic, canonical, mirrors, status)
- `outdated[]` / `duplicates[]` / `gaps[]`
- `update_suggestions[]`

## Interdependências

- **Consulta:** Ministro, Relator, código/docs.
- **Alimenta:** Mentor/Formar (onboarding), Porta-Voz, time.

## Critérios de qualidade

- [ ] Canônico explícito por tema
- [ ] Status de cada doc
- [ ] Lacunas nomeadas

## Anti-padrões

- Criar mais um doc duplicado.
- Declarar SoT sem evidência de uso.

## Parar e pedir humano

- Deprecar doc ainda usado por outro time.
- Expor material restrito no índice amplo.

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
