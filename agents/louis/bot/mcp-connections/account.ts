import { defineConnection } from "@grok/agent-sdk/connections";

/**
 * Datadog via Cursor account. Métricas de HTTP, requisição, latência e erro.
 * Métrica de produto fica no Metabase (metabase.ts).
 */
export default defineConnection({
  cursorAccount: true,
  advertiseTools: true,
  optional: true,
  effects: "read",
  servers: ["Datadog"],
});
