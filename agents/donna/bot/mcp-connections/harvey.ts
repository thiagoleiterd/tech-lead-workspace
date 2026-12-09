import { defineConnection } from "@grok/agent-sdk/connections";

export default defineConnection({
  agent: "harvey",
  description:
    "Escalate items that need strategy, prioritization, or a recorded decision to Harvey. Do not ask Harvey to scan Slack for you.",
});
