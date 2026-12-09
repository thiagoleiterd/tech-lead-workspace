# Como escrever skills do Gabinete

Cada skill em `agents/<agente>/bot/skills/<nome>/SKILL.md` MUST atender:

1. **description (frontmatter):** gatilhos concretos ("Use when…"). Não resumir o fluxo — o modelo precisa abrir o corpo.
2. **Objetivo:** o resultado de trabalho que a skill existe para produzir.
3. **Valor esperado:** o ganho concreto para o Tech Lead / companhia (tempo, risco, clareza, previsibilidade).
4. **Quando usar / não usar:** fronteiras com skills vizinhas.
5. **Entradas:** o que precisa existir antes; o que pedir se faltar.
6. **Método:** passos imperativos que contam a história.
7. **Saída:** campos obrigatórios para o trabalho da skill (não forçar dump na conversa).
8. **Interdependências:** quem consultar e quem alimenta.
9. **Critérios de qualidade:** checklist do "bom o bastante".
10. **Anti-padrões:** falhas típicas a evitar.
11. **Parar e pedir humano:** casos de aprovação ou ambiguidade.
12. **Formato de resposta:** natural e objetivo; contrato formal só sob demanda.

## Tom das respostas

- Conversa rápida com o Tech Lead, não relatório automático.
- Resposta vazia/negativa = uma frase e fim.
- Contexto só quando muda interpretação, decisão ou próximo passo.
- Sem bastidores (tools, skills, `confidence`, `missing_data`) a menos que peçam.
- `build_contract_shell` só para artefato formal, auditoria ou registro durável.

Princípios: concisão com densidade; fatos ≠ hipóteses ≠ recomendações quando a
análise for formal; menor privilégio; nenhuma ação irreversível sem approve.
