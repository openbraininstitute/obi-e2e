/** Reads the describe blocks, tests and imports of a spec, using the oxc parser. */

import { parseSync } from 'oxc-parser';

/** A `test.describe` block. `bodyEnd` is the offset just after its closing brace. */
export type Describe = { title: string; bodyEnd: number };

/** One test of a spec. `fixme` is true for `test.fixme`. */
export type SpecTest = { title: string; fixme: boolean };

/** One import statement, by its offsets in the text, with the names it imports. */
export type Import = { start: number; end: number; names: string[] };

/** What was found in a spec. The lists are empty when `parsed` is false. */
export type SpecScan = {
  parsed: boolean;
  describes: Describe[];
  tests: SpecTest[];
  /** Imports by module, such as `@fixtures/tags`. */
  imports: Record<string, Import>;
};

/** `test.<name>` calls that declare a test. */
const TEST_DECLARERS = new Set(['only', 'skip', 'fixme', 'fail']);

type Node = { type: string; start?: number; end?: number; [key: string]: unknown };

function isNode(value: unknown): value is Node {
  return typeof value === 'object' && value !== null && typeof (value as Node).type === 'string';
}

/** Returns the names in a call: `test.describe.only` gives `['test', 'describe', 'only']`. */
function calleeChain(callee: unknown): string[] {
  if (!isNode(callee)) return [];
  if (callee.type === 'Identifier') return [String(callee.name)];
  if (callee.type === 'MemberExpression' && isNode(callee.property)) {
    return [...calleeChain(callee.object), String(callee.property.name ?? '')];
  }
  return [];
}

/**
 * Returns the title of a test, or null when the argument is not a title.
 *
 * A template such as `` `Build it: ${configuration.name}` `` creates one test per configuration.
 * All of them belong to the case named before the colon, so only that part is returned.
 */
function titleOf(node: unknown): string | null {
  if (!isNode(node)) return null;
  if (node.type === 'Literal' && typeof node.value === 'string') return node.value;
  if (node.type === 'TemplateLiteral' && Array.isArray(node.quasis)) {
    const first = node.quasis[0];
    const value = isNode(first) ? (first.value as { cooked?: unknown } | undefined)?.cooked : null;
    return typeof value === 'string' ? value.replace(/:\s*$/, '') : null;
  }
  return null;
}

function functionArg(args: unknown[]): Node | null {
  const fn = args.find(
    (a) => isNode(a) && (a.type === 'ArrowFunctionExpression' || a.type === 'FunctionExpression')
  );
  return isNode(fn) ? fn : null;
}

/** Scans the text of a spec. `specFile` tells the parser the language. */
export function scanSpec(specText: string, specFile: string): SpecScan {
  const parsed = parseSync(specFile, specText);
  const scan: SpecScan = { parsed: false, describes: [], tests: [], imports: {} };
  if (parsed.errors.length > 0) return scan;
  scan.parsed = true;

  const walk = (node: unknown): void => {
    if (Array.isArray(node)) return void node.forEach(walk);
    if (!isNode(node)) return;

    if (node.type === 'ImportDeclaration' && isNode(node.source)) {
      const specifiers = Array.isArray(node.specifiers) ? node.specifiers : [];
      scan.imports[String(node.source.value)] = {
        start: node.start ?? 0,
        end: node.end ?? 0,
        names: specifiers.flatMap((s) =>
          isNode(s) && isNode(s.imported) ? [String(s.imported.name)] : []
        ),
      };
    }

    if (node.type === 'CallExpression') {
      const chain = calleeChain(node.callee);
      const args = Array.isArray(node.arguments) ? node.arguments : [];
      const title = titleOf(args[0]);
      const fn = functionArg(args);

      if (chain[0] === 'test' && title !== null && fn !== null) {
        if (chain.length === 2 && chain[1] === 'describe') {
          const body = fn.body;
          scan.describes.push({ title, bodyEnd: isNode(body) ? (body.end ?? 0) : 0 });
        } else if (chain.length === 1 || (chain.length === 2 && TEST_DECLARERS.has(chain[1]!))) {
          scan.tests.push({ title, fixme: chain[1] === 'fixme' });
        }
      }
    }

    for (const [key, value] of Object.entries(node)) {
      if (key !== 'type') walk(value);
    }
  };

  walk(parsed.program);
  return scan;
}
