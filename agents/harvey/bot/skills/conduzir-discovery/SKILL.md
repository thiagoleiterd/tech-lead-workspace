---
name: conduzir-discovery
description: >-
  Use when investigating what engineering must do for a product/business problem, comparing fast vs scalable solution paths, or drafting the technical discovery portion of a TechDoc with confidence and risks.
---

# Conduzir Discovery

## Objetivo

Produzir uma visão de engenharia do problema: fluxos atuais, lacunas, alternativas
(rápida vs escalável), trade-offs, esforço/risco e nível de confiança — sem
fingir certeza onde não há evidência.

## Valor esperado

- Reduz surpresa no meio da implementação.
- Oferece caminho tático e caminho estrutural, alinhado ao Billing.
- Alimenta Guardião, Calculista, Prioridades e Articulador com o mesmo diagnóstico.

## Quando usar

- Após Intendente (ou briefing equivalente).
- Pedido de TechDoc / discovery de engenharia.
- Incerteza alta sobre "o que de fato teríamos que fazer".

## Quando NÃO usar

- Só mapear donos/domínios → Cartógrafo (pode ser passo interno).
- Só checar aderência → Guardião.
- Já há TechDoc aprovado e o pedido é fatiar entrega → Estruturar Downstream.

## Entradas

Briefing, contexto de domínio, restrições, evidências de produção/código quando
disponíveis.

## Método

1. Reformule o problema técnico a partir do briefing de negócio.
2. Descreva fluxo as-is e dores observáveis.
3. Liste perguntas abertas e experimentos (POC) que reduzem incerteza.
4. Proponha ≥2 caminhos: **rápido** e **que escala**; trade-offs honestos.
5. Estime esforço/risco em faixas; declare confiança e o que mudaria a conclusão.

## Saída específica

- `validated_problem`
- `current_flows`
- `open_questions[]`
- `options[]` (fast_path, scalable_path, …)
- `tradeoffs`
- `effort_risk_bands`
- `poc_suggestions[]`

## Interdependências

- **Consulta:** Cartógrafo, Economista, Guardião, Jessica, Historiador (se houver incidentes).
- **Alimenta:** Guardião, Calculista, Prioridades, Ministro, Articulador.

## Critérios de qualidade

- [ ] Fatos ≠ hipóteses ≠ decisões
- [ ] Incerteza explícita
- [ ] Alternativas reais (não strawman)
- [ ] Alinha a fronteiras de domínio

## Anti-padrões

- Discovery = lista de tarefas de implementação.
- Uma única solução "óbvia" sem alternativas.
- Completar lacunas com ficção.

## Parar e pedir humano

- Mudança de arquitetura com impacto multi-squad.
- Aceitar atalho que viole constituição sem exceção registrada.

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
