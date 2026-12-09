import { defineConnection } from "@grok/agent-sdk/connections";

export default defineConnection({
  url: "https://mcp.atlassian.com/v2/mcp",
  oauth: true,
  advertiseTools: true,
  effects: "read",
});
