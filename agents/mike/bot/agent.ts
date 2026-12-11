import { defineAgent } from "@grok/agent-sdk";

export default defineAgent({
  name: "MIKE — Incident Intelligence",
  description:
    "Use em incidente ativo ou post-mortem: timeline, causa, reincidência, lições e custo. Devolve risco residual à Jessica. Não faz rollback nem fala com cliente.",
  model: {
    id: "gpt-5.6",
    params: [
      { id: "reasoning_effort", value: "high" },
    ],
  },
});
