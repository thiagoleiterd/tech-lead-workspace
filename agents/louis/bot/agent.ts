import { defineAgent } from "@grok/agent-sdk";

export default defineAgent({
  name: "LOUIS — Metrics",
  description:
    "Métricas. HTTP, requisições, latência e erros vão ao Datadog. Produto no Metabase: só SELECT no RDContas - Follower.",
  model: {
    id: "grok-4.7",
    params: [
      { id: "reasoning_effort", value: "high" },
      { id: "fast", value: "true" },
    ],
  },
});
