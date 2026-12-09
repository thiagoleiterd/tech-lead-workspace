export type Confidence = "low" | "medium" | "high";

export type SpecialistOutput = {
  subject: string;
  scope_version: string;
  analyzed_at: string;
  valid_until: string;
  sources: string[];
  facts: string[];
  hypotheses: string[];
  recommendations: string[];
  assumptions: string[];
  missing_data: string[];
  confidence: Confidence;
  reanalysis_triggers: string[];
};

export function emptyContract(partial: Partial<SpecialistOutput> = {}): SpecialistOutput {
  return {
    subject: partial.subject ?? "",
    scope_version: partial.scope_version ?? "v0",
    analyzed_at: partial.analyzed_at ?? new Date().toISOString(),
    valid_until: partial.valid_until ?? "",
    sources: partial.sources ?? [],
    facts: partial.facts ?? [],
    hypotheses: partial.hypotheses ?? [],
    recommendations: partial.recommendations ?? [],
    assumptions: partial.assumptions ?? [],
    missing_data: partial.missing_data ?? [],
    confidence: partial.confidence ?? "low",
    reanalysis_triggers: partial.reanalysis_triggers ?? [],
  };
}

export function assertContractShape(value: SpecialistOutput): string[] {
  const errors: string[] = [];
  if (!value.subject) errors.push("subject is required");
  if (!["low", "medium", "high"].includes(value.confidence)) {
    errors.push("confidence must be low|medium|high");
  }
  return errors;
}
