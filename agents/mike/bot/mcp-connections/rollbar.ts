import { defineConnection } from "@grok/agent-sdk/connections";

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
