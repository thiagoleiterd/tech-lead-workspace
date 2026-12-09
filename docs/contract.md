# Contrato comum entre especialistas

Toda saída reutilizada por outra skill ou agente MUST informar:

| Campo | Descrição |
|-------|-----------|
| `subject` | Entrega ou incidente |
| `scope_version` | Versão do escopo analisado |
| `analyzed_at` | Data ISO da análise |
| `valid_until` | Validade esperada (ISO ou gatilho) |
| `sources` | Fontes consultadas |
| `facts` | Fatos verificáveis |
| `hypotheses` | Hipóteses |
| `recommendations` | Recomendações |
| `assumptions` | Premissas |
| `missing_data` | Dados ausentes |
| `confidence` | `low` \| `medium` \| `high` |
| `reanalysis_triggers` | Gatilhos que exigem nova análise |

Nunca misture fatos e hipóteses no mesmo bloco sem rótulo.
