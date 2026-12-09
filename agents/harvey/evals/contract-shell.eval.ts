import { defineEval } from "@grok/agent-sdk/evals";

export default defineEval({
  tags: ["contract", "smoke"],
  description: "build_contract_shell returns a specialist contract for a subject.",
  async test(t) {
    await t.send(
      'Call the build_contract_shell tool with subject "entrega-reforma" and scope_version "v1".',
    );
    t.succeeded();
    t.calledTool("build_contract_shell");
  },
});
