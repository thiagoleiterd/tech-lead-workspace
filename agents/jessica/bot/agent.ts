import { defineAgent } from "@grok/agent-sdk";

export default defineAgent({
  name: "JESSICA — Risk & Governance",
  description:
    "Use para riscos de entrega e furos de governança (dono, revisão, evidência). Chama Mike em incidente e Harvey quando o risco muda prioridade/prazo.",
  model: {
    id: "grok-4.7",
    params: [
      { id: "reasoning_effort", value: "high" },
      { id: "fast", value: "true" },
    ],
  },
});
