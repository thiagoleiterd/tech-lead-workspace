import { defineConnection } from "@grok/agent-sdk/connections";

export default defineConnection({
  agent: "donna",
  description:
    "Delegate broad Slack and Gmail follow-up digests to Donna (Executive Operations).",
});
