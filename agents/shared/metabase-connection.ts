import path from "node:path";
import { fileURLToPath } from "node:url";
import { defineConnection } from "@grok/agent-sdk/connections";

/**
 * Metabase MCP (RD Contas) — stdio bridge based on saas-internal
 * scripts/mcp-metabase (Ana Bruna / PR #18139).
 *
 * Credenciais: METABASE_USERNAME / METABASE_PASSWORD (somente leitura).
 * VPN FortiClient é obrigatória; sem ela o Metabase responde 403.
 */
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const mcpDir = path.join(root, "scripts/mcp-metabase");
const python = path.join(mcpDir, ".venv/bin/python");
const app = path.join(mcpDir, "app.py");

export default defineConnection({
  description:
    "SQL ad-hoc no Metabase RD Contas (rd-contas.appspot.com). Somente leitura. Requer VPN.",
  command: python,
  args: [app],
  env: {
    METABASE_USERNAME: "${METABASE_USERNAME}",
    METABASE_PASSWORD: "${METABASE_PASSWORD}",
  },
  advertiseTools: true,
  optional: true,
  effects: "read",
});
