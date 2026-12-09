export type ConstitutionDecision = {
  date: string;
  author: string;
  decision: string;
  rationale: string;
  source: string;
  impact: string;
};

export type ConstitutionRecord = {
  subject: string;
  version: number;
  purpose: string;
  expected_value: string;
  premises: string[];
  decisions: ConstitutionDecision[];
  obsolete_statements: string[];
  updated_at: string;
  approved_by?: string;
  previous_version?: number;
};

export function constitutionKey(subject: string): string {
  return `constitution:${slugify(subject)}`;
}

export function constitutionVersionKey(subject: string, version: number): string {
  return `${constitutionKey(subject)}:v${version}`;
}

export function constitutionIndexKey(): string {
  return 'constitution:index';
}

export function slugify(subject: string): string {
  return subject
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 80) || 'untitled';
}

export function nextVersion(current: ConstitutionRecord | null | undefined): number {
  return (current?.version ?? 0) + 1;
}
