import { defineAgent } from "@grok/agent-sdk";

export default defineAgent({
  description: "Record confirmed delivery decisions and curate sources of truth. Writes require human approval.",
});
