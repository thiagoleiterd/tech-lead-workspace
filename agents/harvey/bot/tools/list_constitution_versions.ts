import { defineTool } from '@grok/agent-sdk/tools';
import { z } from 'zod';
import {
  type ConstitutionRecord,
  constitutionIndexKey,
  constitutionKey,
} from '../lib/constitution';

export default defineTool({
  description:
    'List known delivery constitutions and the current version for each subject. Read-only.',
  inputSchema: z.object({
    subject: z.string().min(1).optional(),
  }),
  effect: 'read',
  execution: 'server',
  async execute({ subject }, ctx) {
    const index = ((await ctx.host.kv.get(constitutionIndexKey())) as string[] | undefined) ?? [];
    const subjects = subject ? [subject] : index;
    const items = [];
    for (const s of subjects) {
      const current = (await ctx.host.kv.get(constitutionKey(s))) as ConstitutionRecord | undefined;
      items.push({
        subject: s,
        version: current?.version ?? null,
        updated_at: current?.updated_at ?? null,
        approved_by: current?.approved_by ?? null,
      });
    }
    return { subjects: items };
  },
});
