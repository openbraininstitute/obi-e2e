/**
 * Writes the structure of a spec from a scenario, so that only the test code is left to write.
 *
 * - One `test.describe` per file, with the title of the file.
 * - One test per case, with the exact title of the case. The title is the only link between them.
 * - A new test is a `test.fixme` with the text of the case as comments.
 * - `For each:` over the seed becomes a loop over the seed's cases.
 *
 * Existing tests are never changed.
 */

import { scanSpec, type SpecScan } from './spec-scan';
import { USERS, type Case, type Casebook } from './types';

/** The text of a spec, and how its tests relate to the cases. */
export type Skeleton = {
  text: string;
  /** Titles of the cases that got a new test. */
  added: string[];
  /** Titles of the cases that already had a test. */
  kept: string[];
  /** Titles of tests that match no case, because one of the two was renamed or removed. */
  orphans: string[];
};

const TAGS = '@fixtures/tags';
const TEST = '@fixtures/test';
const SCAN_CONFIG = '@fixtures/scan-config';

/** Returns the value of a field of the case, or else of the file. */
function field(casebook: Casebook, testCase: Case, key: string): string | undefined {
  const own =
    testCase.fields.find((f) => f.key === key) ?? casebook.fields.find((f) => f.key === key);
  return own?.value.trim();
}

/** Returns the tag constant for the user of a case. */
function tagFor(casebook: Casebook, testCase: Case): string {
  const value = (field(casebook, testCase, 'User') ?? '')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .replace(/\s*,\s*/g, ', ');
  return USERS[value] ?? 'AUTHENTICATED';
}

/** Returns the text as a single-quoted string literal. */
function quote(text: string): string {
  return `'${text.replaceAll('\\', '\\\\').replaceAll("'", "\\'")}'`;
}

/** Returns the loop variable of a case with `For each: … seed`, or null when it has no loop. */
function loopOf(casebook: Casebook, testCase: Case): { variable: string } | null {
  const forEach = testCase.fields.find((f) => f.key === 'For each')?.value;
  const seed = field(casebook, testCase, 'Seed');
  if (forEach === undefined || seed === undefined || !/\bseed\b/i.test(forEach)) return null;

  const variable = (forEach.trim().split(/\s+/)[0] ?? 'configuration').replaceAll(/\W/g, '');
  return { variable: variable || 'configuration' };
}

/** Builds the `test.fixme` of one case. */
function stub(casebook: Casebook, testCase: Case): string {
  const loop = loopOf(casebook, testCase);
  const indent = loop === null ? '  ' : '    ';
  const inner = `${indent}  `;
  const tag = tagFor(casebook, testCase);

  const after = testCase.fields.find((f) => f.key === 'After');
  const notes = [
    ...(after === undefined ? [] : [`${inner}// After: ${after.value}`]),
    ...testCase.sections.flatMap((section) => {
      const label =
        section.kind === 'Steps' ? 'Step' : section.kind === 'Expected' ? 'Expect' : 'Precondition';
      return section.items.map((item) => `${inner}// ${label}: ${item.text}`);
    }),
  ];

  if (loop === null) {
    return [
      `${indent}test.fixme(${quote(testCase.title)}, { tag: ${tag} }, async () => {`,
      ...notes,
      `${indent}});`,
    ].join('\n');
  }

  const title = `\`${testCase.title.replaceAll('`', '\\`')}: \${${loop.variable}.name}\``;
  return [
    `  for (const ${loop.variable} of loadSeed(import.meta.dir).cases) {`,
    `${indent}test.fixme(${title}, { tag: ${tag} }, async () => {`,
    ...notes,
    `${indent}});`,
    '  }',
  ].join('\n');
}

/** Returns the names that the new tests import, by module. */
function importsFor(casebook: Casebook, cases: Case[]): Record<string, string[]> {
  const needed: Record<string, Set<string>> = { [TAGS]: new Set(), [TEST]: new Set(['test']) };
  for (const c of cases) {
    needed[TAGS]!.add(tagFor(casebook, c));
    if (loopOf(casebook, c) !== null) {
      needed[SCAN_CONFIG] ??= new Set();
      needed[SCAN_CONFIG].add('loadSeed');
    }
  }
  return Object.fromEntries(Object.entries(needed).map(([m, names]) => [m, [...names].toSorted()]));
}

/** Adds named imports from `module`. Extends the existing import line when there is one. */
function ensureImport(text: string, scan: SpecScan, module: string, names: string[]): string {
  const have = scan.imports[module];
  if (have === undefined) return `import { ${names.join(', ')} } from '${module}';\n${text}`;

  const merged = [...new Set([...have.names, ...names])].toSorted();
  if (merged.length === have.names.length) return text;
  return `${text.slice(0, have.start)}import { ${merged.join(', ')} } from '${module}';${text.slice(have.end)}`;
}

/**
 * Creates a spec, or adds the missing tests to an existing one.
 *
 * @param existing - Current text of the spec, or null when there is no spec.
 * @throws When the existing spec has a syntax error.
 */
export function skeleton(casebook: Casebook, existing: string | null, specFile: string): Skeleton {
  const title = casebook.title ?? 'Scenario';

  if (existing === null || existing.trim() === '') {
    const header = Object.entries(importsFor(casebook, casebook.cases))
      .toSorted(([a], [b]) => a.localeCompare(b))
      .map(([module, names]) => `import { ${names.join(', ')} } from '${module}';`);
    const text = [
      ...header,
      '',
      `test.describe(${quote(title)}, () => {`,
      casebook.cases.map((c) => stub(casebook, c)).join('\n\n'),
      '});',
      '',
    ].join('\n');
    return { text, added: casebook.cases.map((c) => c.title), kept: [], orphans: [] };
  }

  const scan = scanSpec(existing, specFile);
  if (!scan.parsed) throw new Error(`${specFile} does not parse; fix it before adding to it`);

  const have = new Set(scan.tests.map((t) => t.title));
  const missing = casebook.cases.filter((c) => !have.has(c.title));
  const kept = casebook.cases.filter((c) => have.has(c.title)).map((c) => c.title);
  const wanted = new Set(casebook.cases.map((c) => c.title));
  const orphans = scan.tests.map((t) => t.title).filter((t) => !wanted.has(t));

  if (missing.length === 0) return { text: existing, added: [], kept, orphans };

  let text = existing;
  for (const [module, names] of Object.entries(importsFor(casebook, missing))) {
    // Scan again each time, because a new import moves all offsets after it.
    text = ensureImport(text, scanSpec(text, specFile), module, names);
  }

  const describe = scanSpec(text, specFile).describes.find((d) => d.title === title);
  const stubs = missing.map((c) => stub(casebook, c)).join('\n\n');

  if (describe !== undefined) {
    const at = describe.bodyEnd - 1; // just before the closing brace of the describe body
    text = `${text.slice(0, at).trimEnd()}\n\n${stubs}\n${text.slice(at)}`;
  } else {
    text = `${text.trimEnd()}\n\ntest.describe(${quote(title)}, () => {\n${stubs}\n});\n`;
  }

  return { text, added: missing.map((c) => c.title), kept, orphans };
}
