import { defineAgent } from "@grok/agent-sdk";
import { RDSTATION_ROOT } from "../../shared/rdstation-root.ts";

export default defineAgent({
  name: "HARVEY — Strategy & Decisions",
  description:
    "Entrada principal. Use para pedidos mistos, priorização, prazos, discovery, reports, 1:1 e decisões. Chama Donna (ops), Jessica (riscos), Mike (incidentes) e Rachel (código). Não investiga incidente sozinho.",
  model: {
    id: "gpt-5.6",
    params: [
      { id: "reasoning_effort", value: "high" },
    ],
  },
  local: {
    // Read/write docs and inspect sibling repos under ~/rdstation.
    workspaceDir: RDSTATION_ROOT,
  },
});
