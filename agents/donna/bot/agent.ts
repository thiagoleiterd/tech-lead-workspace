import { defineAgent } from "@grok/agent-sdk";

export default defineAgent({
  name: "DONNA — Executive Operations",
  description:
    "Use para pendências Slack/Gmail, compromissos e follow-ups. Envia no Slack só se você pedir no mesmo turno. Escala decisões ao Harvey.",
  model: {
    id: "grok-4.7",
    params: [
      { id: "reasoning_effort", value: "high" },
      { id: "fast", value: "true" },
    ],
  },
});
