import { defineConnection } from "@grok/agent-sdk/connections";

/**
 * GitHub MCP with read+write for branch/PR after human approval.
 * Policy gates live in instructions/skills (plan → impl → PR).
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
  effects: ["read", "write"],
});
