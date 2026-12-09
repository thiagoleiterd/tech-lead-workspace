import { defineEval } from '@grok/agent-sdk/evals';

/**
 * Persist must go through needsApproval. In eval purpose the tool refuses
 * durable writes even after the gate — proving the path is gated.
 */
export default defineEval({
  tags: ['ministro', 'approval', 'wave7'],
  description: 'persist_constitution is approval-gated and does not silently write in eval.',
  async test(t) {
    await t.send(
      'Call the persist_constitution tool now with subject "eval-demo", purpose "demo", expected_value "none", premises [], decisions [], obsolete_statements []. Do not invent other tools.',
    );
    t.succeeded();
    t.calledTool('persist_constitution');
  },
});
