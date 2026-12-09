# tech-lead-workspace

Multi-agent Agent SDK workspace (`@grok/agent-sdk`). The entry agent is
`agents/harvey`; autonomous peers live beside it.

Roster guide: `npm run serve` then open `http://127.0.0.1:3100/`
(`docs/guia-agentes.html`). Skills are owned per agent — peers call each other.

## Loop

```bash
agent-sdk validate --dir agents
agent-sdk info --dir agents --json
agent-sdk serve --dir agents
agent-sdk run --dir agents/harvey --message "..."
agent-sdk eval --dir agents/harvey
npm run check
```

Run the CLI under Node, never Bun.

## Layout

- `agents/<slug>/bot/instructions.md` is an agent's always-on prompt.
- `agents/<slug>/bot/tools/<name>.ts` is one tool per file.
- `agents/<slug>/bot/lib/` is shared code. Never discovered.
- `agents/<slug>/evals/` is filesystem evals (`evals/evals.config.ts` required).
  Not `bot/evals/`. That path is ignored.
- Harvey calls autonomous peers through `bot/mcp-connections/`.

## Do not

- Grow host TypeScript for formatting, classification, or reply composition.
  That stays in instructions/skills. Host code owns auth, idempotency,
  evidence seeding, and side-effect gates.
- Add npm deps on a first cut. Stick to what `@grok/agent-sdk` already ships.
- Serve an individual agent when debugging it in isolation. Use `--dir agents`
  only when testing peer routing across the full workspace.

## Pointers

- Package loop: `node_modules/@grok/agent-sdk/AGENTS.md`
- Skills: `node_modules/@grok/agent-sdk/skills/` (`create-agent`, `deploy`, `evals`, `hillclimb`, `debug`)
- Docs: `npx @grok/agent-sdk docs`
- LLM docs index: `node_modules/@grok/agent-sdk/dist/docs/llms.txt`
