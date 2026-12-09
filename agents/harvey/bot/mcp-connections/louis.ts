import { defineConnection } from "@grok/agent-sdk/connections";

export default defineConnection({
  agent: "louis",
  description:
    "Delegate metrics to Louis: HTTP/requests/latency/errors via Datadog; product metrics via Metabase SELECT only.",
});
