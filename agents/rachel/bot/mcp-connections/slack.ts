import { defineConnection } from "@grok/agent-sdk/connections";

/**
 * Slack read+write. Send only with explicit human ask in the same turn
 * (pedir-review). Never create conversations.
 */
export default defineConnection({
  cursorAccount: true,
  advertiseTools: true,
  optional: true,
  effects: ["read", "write"],
  servers: ["Slack"],
  disallowedTools: ["slack_create_conversation"],
});
