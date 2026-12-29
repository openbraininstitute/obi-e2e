import { describe, expect, test } from 'bun:test';

const ROOT = new URL('../../', import.meta.url).pathname;

type Contexts = { github: Record<string, unknown>; inputs: Record<string, unknown> };

/** GitHub's `format`: replaces `{0}`, `{1}`… with the values. */
const format = (text: string, ...values: unknown[]) =>
  text.replace(/\{(\d+)\}/g, (_, index) => String(values[Number(index)]));

/**
 * Returns the concurrency group a workflow gives a run.
 *
 * Evaluates the real expression of the YAML file. GitHub's `==`, `&&` and `||` work as in
 * JavaScript for the strings used here.
 */
async function groupOf(file: string, { github, inputs }: Contexts): Promise<string> {
  const source = await Bun.file(`${ROOT}.github/workflows/${file}`).text();
  const { concurrency } = Bun.YAML.parse(source) as { concurrency: { group: string } };

  return concurrency.group.replace(/\$\{\{([\s\S]*?)\}\}/g, (_, expression) => {
    const evaluate = new Function('github', 'inputs', 'format', `return (${expression})`);
    return String(evaluate(github, inputs, format));
  });
}

/** The group of a slow suite that a push started. */
const push = (branch: string, run_id: number) =>
  groupOf('e2e-slow.yml', {
    github: { workflow: 'E2E (slow)', ref_name: branch, run_id },
    inputs: { event: 'push', thread_key: `key-${run_id}` },
  });

/** The group of a staging run started by hand, or restarted on the build `release`. */
const dispatch = (run_id: number, release: string) =>
  groupOf('e2e.yml', {
    github: { workflow: 'E2E', event_name: 'workflow_dispatch', event: {}, run_id },
    inputs: { environment: 'staging', release },
  });

describe('e2e-slow.yml concurrency', () => {
  test('a push does not cancel the slow suite of the other branch', async () => {
    expect(await push('release', 2)).not.toBe(await push('main', 1));
  });

  test('a push replaces the slow suite of the last push to its branch', async () => {
    expect(await push('main', 2)).toBe(await push('main', 1));
  });
});

describe('e2e.yml concurrency', () => {
  test('a manual run and an automatic restart do not cancel each other', async () => {
    expect(await dispatch(2, '')).not.toBe(await dispatch(1, '2026.10.16.2'));
  });

  test('a manual run replaces the last manual run at its target', async () => {
    expect(await dispatch(2, '')).toBe(await dispatch(1, ''));
  });

  test('a restart replaces the restart for the build before it', async () => {
    expect(await dispatch(2, '2026.10.16.3')).toBe(await dispatch(1, '2026.10.16.2'));
  });
});

test('make check runs the same checks as CI', () => {
  const dryRun = Bun.spawnSync(['make', '-n', 'check'], { cwd: ROOT });
  expect(dryRun.stdout.toString()).toContain('bun run check');
});
