import { defineConnection } from "@grok/agent-sdk/connections";

export default defineConnection({
  agent: "harvey",
  description:
    "Escalate when risk changes priority, forecast, or needs an executive decision. Harvey owns prioritization and deadlines; you own the risk register.",
});
