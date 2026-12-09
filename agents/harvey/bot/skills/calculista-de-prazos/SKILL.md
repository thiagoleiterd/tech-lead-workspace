---
name: calculista-de-prazos
description: >-
  Use when estimating delivery time or effort from story mapping, throughput, capacity, dependencies and risks; when leadership asks for a date and you must return scenarios with confidence instead of a single fake deadline.
---

# Calculista de Prazos

## Objetivo

Produzir uma **previsão por cenários** (otimista / provável / pessimista) com
premissas, confiança e fatores de variação — nunca uma data mágica.

## Valor esperado

- Substitui "Team Lead diz o prazo" por previsão negociável e auditável.
- Expõe o efeito de risco, deps e capacidade na data.
- Alimenta priorização e comunicação sem esconder incerteza.

## Quando usar

- Após escopo mínimo (Intendente + decomposição Discovery/Articulador).
- Pedido de ETA, forecast, "dá para a data X?".
- Reforecast após mudança de escopo/risco.

## Quando NÃO usar

- Priorizar o que fazer → Conselheiro de Prioridades.
- Inventar escopo → Discovery.
- Comprometer data externa sem humano → pare.

## Entradas

Escopo/version, decomposição, capacidade, histórico/throughput, riscos,
deps.

## Método

1. Congelar `scope_version` analisada.
2. Incorporar riscos (Jessica) e deps (Cartógrafo); sem risco → confiança↓.
3. Calcular/justificar três cenários + principal fator de variação.
4. Declarar o que invalida a previsão (gatilhos).
5. Comparar com auditorias passadas se houver (previsto vs realizado).

## Saída específica

- `optimistic` / `likely` / `pessimistic` (faixas de data ou esforço)
- `capacity_assumptions`
- `risk_adjustments`
- `confidence`
- `comparison_to_requested_date` (se houver data pedida)

## Interdependências

- **Consulta:** Jessica, Cartógrafo, Inspetor, Auditar Valor (histórico).
- **Alimenta:** Prioridades, Articulador, Porta-Voz, Jessica, Ministro.

## Critérios de qualidade

- [ ] Três cenários
- [ ] Premissas explícitas
- [ ] Sem data única sem intervalo
- [ ] Gatilhos de reforecast

## Anti-padrões

- Média histórica cega.
- Ancorar na data desejada pelo negócio.
- Ignorar interrupções/incidentes.

## Parar e pedir humano

- Compromisso público de data.
- Cenário pessimista inviabiliza meta crítica de negócio.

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
