import { defineConnection } from "@grok/agent-sdk/connections";

/**
 * Cursor-account OAuth connectors already authorized in the Cursor dashboard
 * (browser login). Server names must match Cursor MCP settings; adjust if
 * discovery fails. optional: true keeps local/dev usable when a connector is missing.
 */
export default defineConnection({
  cursorAccount: true,
  advertiseTools: true,
  optional: true,
  // Prefer read-annotated tools when the server marks effects.
  // Slack lives in slack.ts (read+write) so explicit sends remain possible.
  effects: "read",
  // Names must match Cursor MCP connector display names exactly
  // (e.g. "Google-sheets", not "Google Sheets").
  servers: [
    "Gmail",
    "Google-calendar",
    "Google-docs",
    "Google-drive",
    "Google-sheets",
    "Incident_io",
    "Datadog",
  ],
});

