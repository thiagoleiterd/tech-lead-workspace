---
name: escuta-do-time
description: >-
  Use when synthesizing anonymized retrospective themes into aggregated team-health signals, trends, and process experiments — never individual profiles or nominative output.
---

# Escuta do Time

## Objetivo

Extrair temas agregados e anonimizados de retrospectivas: bloqueios, sobrecarga,
autonomia, falhas de processo e experimentos sugeridos.

## Valor esperado

- Dá visão de tendência sem expor indivíduos.
- Transforma retro em experimentos de processo.
- Complementa Diplomacia (quarteto) com sinal do time.

## Quando usar

- Após retrospectiva(s).
- Pedido de temperatura do time / padrões recorrentes.

## Quando NÃO usar

- Alinhamento do quarteto → Diplomacia.
- PDI individual → Mentorar.
- Report amplo com dados de pessoas → proibido.

## Entradas

Notas de retro já autorizadas e preferencialmente anonimizadas.

## Método

1. Agregue temas; remova identificadores.
2. Separe dor recorrente vs evento pontual.
3. Sugira experimentos pequenos e testáveis.
4. Marque confiança e limites da amostra.
5. Recuse produzir saída nominativa.

## Saída específica

- `themes[]` (frequency, trend)
- `experiments[]`
- `sample_limits`
- `privacy_notes`

## Interdependências

- **Consulta:** Inspetor/Relator (processo).
- **Alimenta:** liderança humana; **não** Porta-Voz automático.

## Critérios de qualidade

- [ ] Anonimização
- [ ] Temas agregados
- [ ] Experimentos concretos

## Anti-padrões

- Citar pessoas.
- Transformar retro em denúncia.
- Generalizar amostra mínima.

## Parar e pedir humano

- Qualquer risco de identificação.
- Pedido de "quem reclamou".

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
