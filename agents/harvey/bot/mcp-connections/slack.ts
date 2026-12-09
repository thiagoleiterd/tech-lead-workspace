import { defineConnection } from "@grok/agent-sdk/connections";

/**
 * Slack with read + write so the model can send when the human explicitly
 * asks in the same turn. Policy lives in instructions (never autonomous).
 */
export default defineConnection({
  cursorAccount: true,
  advertiseTools: true,
  optional: true,
  effects: ["read", "write"],
  servers: ["Slack"],
  // Keep messaging; block channel/DM creation from the model toolset.
  disallowedTools: ["slack_create_conversation"],
});
