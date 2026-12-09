---
name: consolidar-riscos
description: >-
  Use when consolidating delivery risks from Jira, Slack, GitHub, observability,
  or incident leftovers into an evidence-backed risk register with owner,
  severity, trend, and next review — never to invent probability or auto-escalate.
---

# Consolidar Riscos

## Objetivo

Manter um **registro vivo de riscos da entrega**: cada item com evidência,
tendência, owner, severidade e próxima revisão.

## Valor esperado

- Escalação consciente (humano confirma antes de alertar).
- Calculista e Prioridades (via Harvey) usam risco real, não rumor.
- Menos surpresa em produção.

## Quando usar

- Pedido de “quais riscos temos?”, digest de riscos, prep de revisão.
- Rotina agendada de consolidação.
- Após incidente (Mike) deixar risco residual.

## Quando NÃO usar

- Investigar causa de incidente ativo → peer `mike`.
- Estimar prazo → Harvey / `calculista-de-prazos`.
- Priorizar backlog → Harvey / `conselheiro-de-prioridades`.
- Listar só pendências Slack → peer `donna` (via Harvey) ou Donna direta.

## Entradas

Fontes com acesso: Jira, Slack, GitHub, Datadog/Rollbar; notas de Mike sobre
risco residual; escopo/versão se houver.

## Método

1. Varra fontes disponíveis; ignore silêncio puro como alerta.
2. Para cada risco: enunciado, evidência (link/id), owner, severidade, tendência, próxima revisão.
3. Separe “exige confirmação humana para escalar” do resto.
4. Se faltar evidência, diga o que falta — não invente probabilidade.
5. Se o risco nasceu de incidente, cite o peer Mike / id do incidente.

## Saída específica

- `risks[]` (risco, evidência, owner, severity, trend, next_review)
- `needs_human_escalation[]`
- `sources_consulted[]` / limitações se fonte indisponível

## Interdependências

- **Consulta:** peer `mike` (histórico/reincidência), Jira/Slack/obs.
- **Alimenta:** Harvey (Calculista/Prioridades), humanos, rotina de riscos.

## Critérios de qualidade

- [ ] Todo risco tem evidência ou está marcado como hipótese fraca
- [ ] Owner e próxima revisão presentes nos que exigem atenção
- [ ] Sem auto-escalação

## Anti-padrões

- Relatório vazio com seções burocráticas.
- “Alto risco” sem link/fato.
- Tratar menção solta no Slack como risco confirmado.

## Parar e pedir humano

Antes de postar alerta no Slack ou escalar formalmente.

## Formato de resposta

Comece pelos riscos que exigem atenção. Se não houver risco com evidência, uma
frase basta. Contrato formal só se pedirem.
