---
name: diplomacia-do-quarteto
description: >-
  Use when assessing alignment among Team Lead, PM, Product Designer, and Tech Lead from shared artifacts and decisions — never from private intent or performance scoring.
---

# Diplomacia do Quarteto

## Objetivo

Medir clareza e consistência de alinhamento do quarteto (TL, PM, PD, Tech Lead)
a partir de artefatos e decisões — não avaliar pessoas.

## Valor esperado

- Detecta divergência de escopo/prioridade/entendimento cedo.
- Gera perguntas de realinhamento objetivas.
- Reduz atrito político virando discussão de artefato.

## Quando usar

- Sensação de "não estamos alinhados".
- Antes de grandes decisões de roadmap.
- Após mudanções de premissa.

## Quando NÃO usar

- Saúde agregada de retrospectiva → Escuta do Time.
- Mediação de conflito interpessoal sensível sem mandate humano.
- Avaliação de desempenho.

## Entradas

Docs/decisões/prioridades/visões compartilhadas do quarteto (autorizados).

## Método

1. Compare declarações de problema, prioridade, escopo e sucesso.
2. Liste convergências e divergências com citação de artefato.
3. Ache decisões sem owner e expectativas incompatíveis.
4. Proponha perguntas de realinhamento (sem atribuir intenção).
5. Nunca produza nota ou ranking de pessoas.

## Saída específica

- `convergences[]`
- `divergences[]` (artifacts)
- `ownerless_decisions[]`
- `realignment_questions[]`

## Interdependências

- **Consulta:** Ministro, Intendente, Prioridades.
- **Alimenta:** Mestre de Cerimônias, humano (quarteto). Sem Porta-Voz amplo.

## Critérios de qualidade

- [ ] Baseado em artefatos
- [ ] Sem atribuição de intenção
- [ ] Perguntas acionáveis

## Anti-padrões

- Psicanalisar o time.
- Usar DMs privadas.
- "Fulano está desalinhado".

## Parar e pedir humano

- Qualquer dado sensível de pessoa.
- Pedido de feedback de desempenho.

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
