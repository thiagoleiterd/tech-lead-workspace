import { defineHook, type HookContext } from '@grok/agent-sdk/hooks';
import type { JsonValue } from '@grok/agent-sdk';

type AuditEntry = {
  at: string;
  type: string;
  sessionId: string;
  channel?: string;
  purpose?: string;
  toolName?: string;
  callId?: string;
  isError?: boolean;
  confidenceHint?: string;
};

const SENSITIVE = /(token|password|secret|authorization|cookie|cpf|cart[aã]o|card)/i;

function redact(value: unknown): unknown {
  if (typeof value === 'string') {
    if (SENSITIVE.test(value)) return '[redacted]';
    return value.length > 500 ? `${value.slice(0, 500)}…` : value;
  }
  if (Array.isArray(value)) return value.slice(0, 20).map(redact);
  if (value && typeof value === 'object') {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value as Record<string, unknown>)) {
      out[k] = SENSITIVE.test(k) ? '[redacted]' : redact(v);
    }
    return out;
  }
  return value;
}

async function push(ctx: HookContext, entry: Omit<AuditEntry, 'at' | 'sessionId' | 'channel' | 'purpose'>) {
  const full: AuditEntry = {
    at: new Date().toISOString(),
    sessionId: ctx.session.id,
    channel: ctx.channel?.id,
    purpose: ctx.session.purpose,
    ...entry,
  };
  console.log(JSON.stringify({ gabinete_audit: redact(full) }));

  const key = 'audit:events';
  const prior = ((await ctx.host.kv.get(key)) as AuditEntry[] | undefined) ?? [];
  const next = [...prior.slice(-499), full] as unknown as JsonValue;
  await ctx.host.kv.put(key, next);
}

/**
 * Observability of the gabinete: invocations, approvals, failures — without PII.
 */
export default defineHook({
  events: {
    async 'turn.completed'(event, ctx) {
      if (ctx.session.purpose === 'eval') return;
      await push(ctx, {
        type: 'turn.completed',
        confidenceHint:
          typeof event.data.result === 'string' && /confidence/i.test(event.data.result)
            ? 'mentioned'
            : 'absent',
      });
    },
    async 'turn.failed'(event, ctx) {
      await push(ctx, {
        type: 'turn.failed',
        toolName: event.data.code,
      });
    },
    async 'action.approval_requested'(event, ctx) {
      await push(ctx, {
        type: 'action.approval_requested',
        callId: event.data.callId,
        toolName: event.data.toolName,
      });
    },
    async 'action.approval_resolved'(event, ctx) {
      await push(ctx, {
        type: 'action.approval_resolved',
        callId: event.data.callId,
        toolName: event.data.toolName,
      });
    },
    async 'action.result'(event, ctx) {
      if (ctx.session.purpose === 'eval') return;
      await push(ctx, {
        type: 'action.result',
        callId: event.data.callId,
        toolName: event.data.toolName,
        isError: event.data.isError,
      });
    },
  },
});
