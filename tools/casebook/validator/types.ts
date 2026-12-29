/** Types and constants shared by the validator. */

/** The fields that a scenario file may contain. */
export const FIELD_KEYS = ['User', 'Page', 'Seed', 'After', 'For each', 'Only on'] as const;

/** Name of a field. */
export type FieldKey = (typeof FIELD_KEYS)[number];

/** Fields that are allowed on a case only, not under the title of the file. */
export const CASE_ONLY_FIELDS: readonly FieldKey[] = ['After', 'For each'];

/** The headings inside a case. */
export const SECTION_KINDS = ['Precondition', 'Steps', 'Expected'] as const;

/** Name of a section. */
export type SectionKind = (typeof SECTION_KINDS)[number];

/** The values that `Only on:` accepts. */
export const ENVIRONMENTS = ['staging', 'production'] as const;

/** The values that `User:` accepts, each with its constant in fixtures/tags.ts. */
export const USERS: Record<string, string> = {
  visitor: 'VISITOR',
  authenticated: 'AUTHENTICATED',
  credits: 'CREDITS',
  onboarding: 'ONBOARDING',
};

/** One `Key: value` line. */
export type Field = { key: FieldKey; value: string; line: number };

/** One step or one expected result. A text over several lines is joined into one. */
export type Item = { text: string; line: number };

/** One section of a case, with its lines. */
export type Section = { kind: SectionKind; line: number; items: Item[] };

/** One `## ` heading with everything below it. `prose` holds the free text. */
export type Case = {
  title: string;
  line: number;
  fields: Field[];
  prose: string[];
  sections: Section[];
};

/** A parsed scenario file. */
export type Casebook = {
  file: string;
  title: string | null;
  fields: Field[];
  prose: string[];
  cases: Case[];
  /** True when the file still has a gherkin block. Such a file is not checked. */
  legacy: boolean;
};

/** Only an `error` makes the check fail. */
export type Severity = 'error' | 'warning';

/** One problem found in a file. */
export type Diagnostic = {
  rule: string;
  severity: Severity;
  file: string;
  /** Line number, from 1. Zero means the whole file. */
  line: number;
  message: string;
  found?: string;
  expected?: string;
  fix?: string;
  why?: string;
};

/** Options for the checks. */
export type ValidateOptions = {
  /**
   * Whether to check that the file named by `Seed:` exists.
   *
   * @defaultValue true
   */
  seeds?: boolean;
};

/** The parsed file with all its problems. */
export type FileResult = {
  file: string;
  casebook: Casebook;
  diagnostics: Diagnostic[];
};
