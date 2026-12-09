import { defineAgent } from "@grok/agent-sdk";

export default defineAgent({
  name: "HARVEY — Strategy & Decisions",
  description:
    "Entrada principal. Use para pedidos mistos, priorização, prazos, discovery, reports, 1:1 e decisões. Chama Donna (ops), Jessica (riscos) e Mike (incidentes). Não investiga incidente sozinho.",
  model: {
    id: "grok-4.7",
    params: [
      { id: "reasoning_effort", value: "high" },
      { id: "fast", value: "true" },
    ],
  },
});
