import path from "node:path";
import { fileURLToPath } from "node:url";

/**
 * Parent of saas-internal, billing-library, tech-lead-workspace, etc.
 * agents/shared → agents → tech-lead-workspace → rdstation
 */
export const RDSTATION_ROOT = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "../../..",
);
