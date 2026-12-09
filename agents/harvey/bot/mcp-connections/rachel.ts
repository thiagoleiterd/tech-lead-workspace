import { defineConnection } from "@grok/agent-sdk/connections";

export default defineConnection({
  agent: "rachel",
  description:
    "Delegate implementation work to Rachel: plan with human validation, implement, then branch/PR and Slack review request only with explicit approvals.",
});
