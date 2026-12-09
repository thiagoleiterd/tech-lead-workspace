---
name: cartografo-dos-dominios
description: >-
  Use when identifying which Billing squads, domains, systems, owners, and contracts a change touches; when clarifying blast radius or who must join a decision.
---

# Cartógrafo dos Domínios

## Objetivo

Produzir um mapa de impacto com evidência: squads, domínios, sistemas, owners,
dependências e contratos afetados.

## Valor esperado

- Evita surpresa de ownership no meio da entrega.
- Reduz trabalho no domínio errado / legado sem necessidade.
- Diz quem precisa estar na mesa (não só "Billing").

## Quando usar

- Início de discovery ou TechDoc.
- Mudança que pode cruzar payments, taxes, subscriptions, catalog, etc.
- Pedido "quem é dono disso?".

## Quando NÃO usar

- Avaliar aderência arquitetural → Guardião.
- Estimar prazo → Calculista.

## Entradas

Descrição da mudança, pistas de código/docs, CODEOWNERS/catálogo se houver.

## Método

1. Liste candidatos a domínio/sistema tocados.
2. Para cada um, cite **evidência** (path, doc, owner histórico) — nome de pasta ≠ prova.
3. Mapeie deps e contratos (APIs, eventos, PubSub/Rabbit legado).
4. Indique pessoas/squads a envolver e riscos de fronteira.
5. Marque zonas legadas (`domains/`) vs preferidas (`app/` / `app-components/`).

## Saída específica

- `impact_map[]` (domain, systems, owners, evidence, risk)
- `dependencies[]`
- `contracts_affected[]`
- `required_participants[]`
- `legacy_flags[]`

## Interdependências

- **Consulta:** Discovery, Ministro/docs, código.
- **Alimenta:** Discovery, Guardião, Calculista, Articulador, Prioridades, Mike.

## Critérios de qualidade

- [ ] Evidência por item
- [ ] Owners acionáveis
- [ ] Contratos/deps não omitidos

## Anti-padrões

- "Toca tudo" sem evidência.
- Ownership por achismo.
- Ignorar consumidores externos.

## Parar e pedir humano

- Conflito de ownership entre squads.
- Mudança em contrato público sem versionamento claro.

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
