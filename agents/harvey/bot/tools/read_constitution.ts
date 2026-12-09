import { defineTool } from '@grok/agent-sdk/tools';
import { z } from 'zod';
import {
  type ConstitutionRecord,
  constitutionKey,
  constitutionVersionKey,
} from '../lib/constitution';

export default defineTool({
  description:
    'Read the persisted delivery constitution for a subject (current or a specific version). Read-only.',
  inputSchema: z.object({
    subject: z.string().min(1),
    version: z.number().int().positive().optional(),
  }),
  effect: 'read',
  execution: 'server',
  async execute({ subject, version }, ctx) {
    const key =
      version === undefined
        ? constitutionKey(subject)
        : constitutionVersionKey(subject, version);
    const value = (await ctx.host.kv.get(key)) as ConstitutionRecord | undefined;
    if (!value) {
      return {
        found: false,
        subject,
        version: version ?? null,
        message: 'No constitution stored for this subject/version.',
      };
    }
    return { found: true, constitution: value };
  },
});
