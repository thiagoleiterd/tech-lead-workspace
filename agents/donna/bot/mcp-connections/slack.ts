import { defineConnection } from "@grok/agent-sdk/connections";

/**
 * Slack with read + write so the secretary can send when the human explicitly
 * asks in the same turn. Schedules stay draft/read-only via instructions.
 */
export default defineConnection({
  cursorAccount: true,
  advertiseTools: true,
  optional: true,
  effects: ["read", "write"],
  servers: ["Slack"],
  disallowedTools: ["slack_create_conversation"],
});
