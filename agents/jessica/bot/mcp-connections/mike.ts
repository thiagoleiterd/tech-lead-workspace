import { defineConnection } from "@grok/agent-sdk/connections";

export default defineConnection({
  agent: "mike",
  description:
    "Ask Mike (Incident Intelligence) for incident timeline, recurrence, or residual risk after an incident. Do not investigate root cause yourself.",
});
