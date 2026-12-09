# Segurança e aprovação humana

## Princípios

1. Somente leitura por padrão.
2. Escrita externa, dados de pessoas e finanças exigem aprovação humana.
3. Não logar PII, credenciais, tokens ou dados de cartão.
4. Anonimizar insumos do Ouvidor e restringir acesso do Mentor.

## Ações proibidas (autônomas)

- Enviar/responder no Slack sem pedido explícito no mesmo turno
- Executar rollback / desligar integração
- Comunicar clientes sobre incidente
- Merge ou deploy
- Gravar constituição sem approve
- Ranquear ou avaliar pessoas por sinais indiretos
- Inventar custo/hora financeiro sem fonte autorizada

Envio no Slack é permitido **somente** quando o humano pede explicitamente
neste turno (canal/pessoa + conteúdo ou “envie isso”). Schedules e digests
continuam só leitura / rascunho.

## Checklist de aprovação humana

Antes de qualquer side-effect externo:

- [ ] Rascunho revisado
- [ ] Audiência correta
- [ ] Sem dado sensível indevido
- [ ] Owner humano explícito

## MCP

- Conectores sobem com `optional: true` e preferência a `effects: "read"`.
- Tokens só via `${ENV}` / `.env` local — nunca hardcoded.
- OAuth Cursor-account: quem fala com o agente pode acionar os conectores da
  conta; não use `--allow-anonymous` com account MCP.

## Memória / schedules

- `persist_constitution` exige `needsApproval` e registra `approved_by`.
- Schedules só leem e rascunham; não respondem Slack nem enviam report sozinhos.
- Hook `audit` redige secrets; ver `docs/observability.md`.

