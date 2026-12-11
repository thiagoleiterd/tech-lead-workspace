import { defineAgent } from "@grok/agent-sdk";
import { RDSTATION_ROOT } from "../../shared/rdstation-root.ts";

export default defineAgent({
  name: "RACHEL — Developer",
  description:
    "Implementações nos checkouts locais (saas-internal, billing-library, …). Plano → código no repo certo → commit/push/PR só com pedido explícito.",
  model: {
    id: "gpt-5.6",
    params: [
      { id: "reasoning_effort", value: "high" },
    ],
  },
  local: {
    // Shared tree with saas-internal, billing-library, objects-api, etc.
    workspaceDir: RDSTATION_ROOT,
  },
});
