import { defineConnection } from "@grok/agent-sdk/connections";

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
