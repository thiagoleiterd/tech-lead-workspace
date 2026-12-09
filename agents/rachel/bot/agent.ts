import { defineAgent } from "@grok/agent-sdk";

export default defineAgent({
  name: "RACHEL — Developer",
  description:
    "Implementações. Entende o problema, monta plano e pede validação; depois implementa; com aprovação cria branch/PR; mensagem de review no Slack só com pedido explícito.",
  model: {
    id: "grok-4.7",
    params: [
      { id: "reasoning_effort", value: "high" },
      { id: "fast", value: "true" },
    ],
  },
});
