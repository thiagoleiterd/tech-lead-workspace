import { defineConnection } from "@grok/agent-sdk/connections";

/**
 * GitHub MCP via the official container (same pattern as ~/.cursor/mcp.json).
 * Requires Docker and GITHUB_PERSONAL_ACCESS_TOKEN.
 */
export default defineConnection({
  command: "docker",
  args: [
    "run",
    "-i",
    "--rm",
    "-e",
    "GITHUB_PERSONAL_ACCESS_TOKEN",
    "ghcr.io/github/github-mcp-server",
  ],
  env: {
    GITHUB_PERSONAL_ACCESS_TOKEN: "${GITHUB_PERSONAL_ACCESS_TOKEN}",
  },
  advertiseTools: true,
  optional: true,
  effects: "read",
});
