import { defineConnection } from "@grok/agent-sdk/connections";

export default defineConnection({
  agent: "jessica",
  description:
    "Hand residual delivery risks from an incident to Jessica (Risk & Governance) for the living risk register. One-way: do not ask Jessica to run the incident.",
});
