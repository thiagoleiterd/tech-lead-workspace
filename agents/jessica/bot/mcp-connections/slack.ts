import { defineConnection } from "@grok/agent-sdk/connections";

/**
 * Slack with read + write so Jessica can post when the human explicitly
 * asks in the same turn. No autonomous escalation posts.
 */
export default defineConnection({
  cursorAccount: true,
  advertiseTools: true,
  optional: true,
  effects: ["read", "write"],
  servers: ["Slack"],
  disallowedTools: ["slack_create_conversation"],
});
