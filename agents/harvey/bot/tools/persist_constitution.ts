import { defineTool } from '@grok/agent-sdk/tools';
import { z } from 'zod';
import {
  type ConstitutionRecord,
  constitutionIndexKey,
  constitutionKey,
  constitutionVersionKey,
  nextVersion,
} from '../lib/constitution';

const decisionSchema = z.object({
  date: z.string().min(1),
  author: z.string().min(1),
  decision: z.string().min(1),
  rationale: z.string().min(1),
  source: z.string().min(1),
  impact: z.string().min(1),
});

/**
 * Durable write of a delivery constitution. Always parks for human approval.
 * Immutable version history is kept under constitution:{subject}:vN.
 */
export default defineTool({
  description:
    'Persist an approved delivery constitution (Ministro). ALWAYS requires human approval before writing. Creates an immutable version snapshot.',
  needsApproval: true,
  effect: 'write',
  execution: 'server',
  dryRunResult: {
    persisted: false,
    dry_run: true,
    message: 'Would persist constitution after human approval.',
  },
  inputSchema: z.object({
    subject: z.string().min(1),
    purpose: z.string().min(1),
    expected_value: z.string().min(1),
    premises: z.array(z.string()).default([]),
    decisions: z.array(decisionSchema).default([]),
    obsolete_statements: z.array(z.string()).default([]),
  }),
  async execute(input, ctx) {
    if (ctx.session.purpose === 'eval') {
      // Evals must not mutate durable state; prove the gate exists without writing.
      return {
        persisted: false,
        blocked_for_eval: true,
        message: 'Eval session: persist_constitution refused to write (approval gate exercised).',
        subject: input.subject,
      };
    }

    const key = constitutionKey(input.subject);
    const previous = (await ctx.host.kv.get(key)) as ConstitutionRecord | undefined;
    const version = nextVersion(previous);
    const approvedBy =
      ctx.approvedBy?.label ||
      ctx.approvedBy?.attributes?.user_id ||
      ctx.session.auth?.label ||
      ctx.session.auth?.principalId ||
      'unknown';

    const record: ConstitutionRecord = {
      subject: input.subject,
      version,
      purpose: input.purpose,
      expected_value: input.expected_value,
      premises: input.premises,
      decisions: input.decisions,
      obsolete_statements: input.obsolete_statements,
      updated_at: new Date().toISOString(),
      approved_by: String(approvedBy),
      previous_version: previous?.version,
    };

    // Immutable snapshot first, then current pointer.
    await ctx.host.kv.put(constitutionVersionKey(input.subject, version), record);
    await ctx.host.kv.put(key, record);

    const index = ((await ctx.host.kv.get(constitutionIndexKey())) as string[] | undefined) ?? [];
    if (!index.includes(input.subject)) {
      await ctx.host.kv.put(constitutionIndexKey(), [...index, input.subject]);
    }

    // Durable file copy for audit / export (deployment scope).
    await ctx.host.files.write(
      `constitutions/${input.subject.replace(/[^a-zA-Z0-9._-]+/g, '_')}/v${version}.json`,
      JSON.stringify(record, null, 2),
      { scope: 'deployment' },
    );

    const auditKey = 'audit:constitution';
    const prior =
      ((await ctx.host.kv.get(auditKey)) as Array<Record<string, string | number>> | undefined) ??
      [];
    await ctx.host.kv.put(auditKey, [
      ...prior.slice(-199),
      {
        event: 'constitution.persisted',
        subject: input.subject,
        version,
        approved_by: record.approved_by ?? 'unknown',
        at: new Date().toISOString(),
      },
    ]);

    return {
      persisted: true,
      version,
      approved_by: record.approved_by,
      subject: input.subject,
    };
  },
});
