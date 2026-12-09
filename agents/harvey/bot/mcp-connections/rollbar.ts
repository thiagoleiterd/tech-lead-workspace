import { defineConnection } from "@grok/agent-sdk/connections";

/**
 * Rollbar MCP (stdio). Requires ROLLBAR_ACCESS_TOKEN (read/project token).
 */
export default defineConnection({
  command: "npx",
  args: ["-y", "@rollbar/mcp-server@latest"],
  env: {
    ROLLBAR_ACCESS_TOKEN: "${ROLLBAR_ACCESS_TOKEN}",
  },
  advertiseTools: true,
  optional: true,
  effects: "read",
});
