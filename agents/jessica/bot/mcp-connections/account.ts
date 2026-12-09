import { defineConnection } from "@grok/agent-sdk/connections";

export default defineConnection({
  cursorAccount: true,
  advertiseTools: true,
  optional: true,
  effects: "read",
  // Slack lives in slack.ts (read+write) for explicit sends only.
  servers: ["Datadog"],
});

