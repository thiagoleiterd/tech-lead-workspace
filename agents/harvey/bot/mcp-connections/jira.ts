import { defineConnection } from "@grok/agent-sdk/connections";

export default defineConnection({
  url: "https://mcp.atlassian.com/v2/mcp",
  oauth: true,
  advertiseTools: true,
  // Sem auth, o turno não deve morrer — GitHub/Slack etc. seguem.
  optional: true,
  effects: "read",
});
