import { defineTool } from "@grok/agent-sdk/tools";
import { z } from "zod";
import { emptyContract } from "../lib/contract";

export default defineTool({
  description:
    "Return an empty contract shell for a formal analysis, audit, decision, risk report, or estimate. Do not use for simple conversational answers.",
  inputSchema: z.object({
    subject: z.string().min(1),
    scope_version: z.string().default("v0"),
  }),
  effect: "read",
  execution: "server",
  async execute({ subject, scope_version }) {
    return emptyContract({ subject, scope_version });
  },
});
