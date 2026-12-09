---
name: estruturar-downstream
description: >-
  Use when an approved TechDoc must become executable waves: story mapping, owners, acceptance criteria, DoD, rollout, observability, and validation milestones.
---

# Estruturar Downstream

## Objetivo

Transformar TechDoc aprovado em estratégia executável: ondas que entregam
capacidade verificável (ou reduzem risco), com owners e critérios claros.

## Valor esperado

- Evita fatiar por camada técnica ("só migration", "só API") sem valor.
- Dá ao Team Lead/time um plano acionável pós-upstream.
- Conecta instrumentação e validação de valor às ondas.

## Quando usar

- TechDoc/prioridade aprovados; hora de story mapping e waves.
- Replanejar ondas após corte de escopo.

## Quando NÃO usar

- Discovery ainda aberto → Conduzir Discovery.
- Só estimar data → Calculista.
- Só checar gate → Inspetor.

## Entradas

TechDoc, decisão de prioridade, previsão do Calculista, mapa de domínios.

## Método

1. Derive capacidades/resultados incrementais (não tarefas técnicas soltas).
2. Ordene ondas por dependência e risco.
3. Para cada onda: owner, aceite, DoD, observabilidade, comunicação.
4. Defina marcos de validação (técnico + valor).
5. Liste riscos residuais e handoffs ao Donna/Jessica.

## Saída específica

- `waves[]` (goal, scope, owner, deps, acceptance, dod, rollout_notes)
- `story_map_summary`
- `validation_milestones[]`
- `observability_plan`
- `comms_plan`

## Interdependências

- **Consulta:** Cartógrafo, Inspetor, Jessica, Economista, Porta-Voz.
- **Alimenta:** Donna, Jessica, Inspetor, Calculista, Mestre, Auditar Valor.

## Critérios de qualidade

- [ ] Cada onda verificável
- [ ] Owners explícitos
- [ ] Aceite testável
- [ ] Observabilidade não é afterthought

## Anti-padrões

- Wave = "backend" depois "frontend".
- DoD vazio.
- Rollout sem monitoramento.

## Parar e pedir humano

- Corte de escopo que muda a hipótese de valor.
- Rollout em produção financeira sem plano de virada.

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
