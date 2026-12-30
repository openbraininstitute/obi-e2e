import { afterEach, describe, expect, test } from 'bun:test';

import { type Summary, buildSummary } from './summarize-results';
import {
  buildCard,
  buildCardWithinLimit,
  buildBadge,
  buildParentCard,
  buildPosts,
  buildStoppedPayload,
  buildThreadPayload,
  groupFailures,
  parseMentions,
  previousRun,
  TEAMS_PAYLOAD_LIMIT,
} from './teams-card';

type Node = Record<string, unknown> & { type?: string };

function collect(root: unknown, predicate: (node: Node) => boolean): Node[] {
  const found: Node[] = [];
  const visit = (node: unknown): void => {
    if (!node || typeof node !== 'object') return;
    if (!Array.isArray(node) && predicate(node as Node)) found.push(node as Node);
    for (const value of Object.values(node)) visit(value);
  };
  visit(root);
  return found;
}

function walk(node: unknown, found: string[]): void {
  if (!node || typeof node !== 'object') return;
  const record = node as {
    type?: string;
    text?: string;
    version?: string;
    msteams?: { width?: string };
  };
  if (typeof record.type === 'string') found.push(record.type);
  if (typeof record.text === 'string') found.push(record.text);
  if (record.version === '1.5') found.push('schema:1.5');
  if (record.msteams?.width === 'Full') found.push('width:Full');
  if (Array.isArray(node)) {
    for (const item of node) walk(item, found);
    return;
  }
  for (const value of Object.values(node)) walk(value, found);
}

/** Returns the text of each cell, row by row, of the last table on the card. */
function tableRows(card: unknown): unknown[][] {
  const last = collect(card, (node) => node.type === 'Table').at(-1);
  return collect(last, (node) => node.type === 'TableRow').map((row) =>
    collect(row, (node) => node.type === 'TextBlock').map((block) => block.text)
  );
}

/** Returns the rows of a small table on the card, such as "Tests", as label, value and colour. */
function panelRows(card: unknown, title: string): unknown[][] {
  const column = collect(card, (node) => {
    const items = node.type === 'Column' ? (node.items as Node[]) : [];
    return items[0]?.text === title;
  })[0];
  return collect(column, (node) => node.type === 'ColumnSet').map((row) => {
    const [label, value] = collect(row, (node) => node.type === 'TextBlock');
    return [label?.text, value?.text, value?.color];
  });
}

/** Builds a failing test named `title`. All of them are in the same file. */
function failure(title: string) {
  return {
    title,
    section: 'data',
    file: 'scenarios/data/a/a.spec.ts',
    line: 1,
    project: 'private',
    error: 'Error: boom',
  };
}

describe('buildCard', () => {
  test('renders the counts and a table of the services, but no features', () => {
    const summary = buildSummary(
      {
        suites: [
          {
            title: 'Home page',
            specs: [
              {
                title: 'shows the landing page',
                file: 'scenarios/site/home/home.spec.ts',
                tests: [{ status: 'expected', results: [{ status: 'passed', duration: 3_000 }] }],
              },
            ],
          },
        ],
        stats: { expected: 1, unexpected: 0, flaky: 0, skipped: 0, duration: 3_000 },
      },
      [
        { key: 'ai-agent', label: 'AI agent', version: '0.7.0', status: 'healthy' },
        {
          key: 'obi-one',
          label: 'OBI One',
          version: '2026.12.15',
          released: '2026-12-22',
          status: 'healthy',
        },
        {
          key: 'entitycore',
          label: 'Entity core',
          version: '2026.12.7',
          released: '2026-12-23',
          status: 'healthy',
        },
        {
          key: 'launch-system',
          label: 'Launch system',
          status: 'skipped',
          problem: 'reachable only inside the VPC',
        },
      ],
      { E2E_ENVIRONMENT: 'staging', PLAYWRIGHT_BROWSER: 'chromium', GITHUB_EVENT_NAME: 'schedule' }
    );

    const card = buildCard(summary);
    const found: string[] = [];
    walk(card, found);

    expect(found).toContain('schema:1.5');
    expect(found).toContain('width:Full');
    // The newest release first, and the services without a known day last.
    expect(tableRows(card)).toEqual([
      ['Service', 'Version', 'Released'],
      ['Entity core', '2026.12.7', '23 Dec 2026'],
      ['OBI One', '2026.12.15', '22 Dec 2026'],
      ['AI agent', '0.7.0', '—'],
    ]);
    expect(found).toContain('Open Brain Institute Platform e2e');
    expect(found).toContain('Passed');

    expect(panelRows(card, 'Tests')).toEqual([
      ['🟢 Passed', '1', 'Good'],
      ['🔴 Failed', '0', undefined],
      ['🟠 Flaky', '0', undefined],
      ['🔵 Skipped', '0', undefined],
    ]);
    expect(found).toContain('Took 3s · no earlier run to compare with');

    expect(found).not.toContain('Features');
    expect(found).not.toContain('↳ Home page');
    expect(found).not.toContain('▸ site');
    expect(collect(card, (node) => node.type === 'Action.ToggleVisibility')).toHaveLength(0);
  });

  test('lists the services that are down in a table of their own', () => {
    const card = buildCard({
      ...buildSummary({ suites: [], stats: {} }),
      services: [
        { key: 'entitycore', label: 'Entity core', version: '1.2.3', status: 'healthy' },
        { key: 'obi-one', label: 'OBI one', version: '2.0.0', status: 'down', problem: '502' },
      ],
    });
    const found: string[] = [];
    walk(card, found);

    expect(found.filter((item) => item === 'Table')).toHaveLength(2);
    expect(found).toContain('Services down');
    expect(found).toContain('OBI one');
    expect(found).toContain('502');
    expect(tableRows(card)).toEqual([
      ['Service', 'Version', 'Released'],
      ['Entity core', '1.2.3', '—'],
    ]);
  });

  test('marks the header failed when a test failed', () => {
    const card = buildCard({
      passed: 0,
      failed: 1,
      flaky: 0,
      skipped: 0,
      durationMs: 1000,
      environment: 'staging',
      baseUrl: '',
      browser: 'chromium',
      commit: 'deadbeef',
      runUrl: '',
      reportUrl: '',
      trigger: 'Manual',
      failures: [
        {
          title: 'Home page › boom',
          section: 'site',
          file: 'scenarios/site/home/home.spec.ts',
          line: 4,
          project: 'public',
          error: 'timeout',
        },
      ],
      totalFailures: 1,
      services: [],
      features: [
        {
          name: 'Home page',
          section: 'site',
          passed: 2,
          failed: 1,
          flaky: 0,
          skipped: 0,
          durationMs: 1000,
        },
      ],
    });

    const found: string[] = [];
    walk(card, found);
    expect(found).toContain('Failed');
    expect(found).toContain('🔴 Failed · 1');
    expect(found).toContain('timeout');
    expect(found).toContain('✗ Home page › boom · scenarios/site/home/home.spec.ts:4');
    expect(found).not.toContain('Table');
  });

  test('files a service that did not answer under the backend, with its likely cause', () => {
    const card = buildCard({
      passed: 0,
      failed: 1,
      flaky: 0,
      skipped: 0,
      durationMs: 1000,
      environment: 'staging',
      baseUrl: '',
      browser: 'chromium',
      commit: 'deadbeef',
      runUrl: '',
      reportUrl: '',
      trigger: 'Manual',
      failures: [
        {
          title: 'Synthesized morphology listing › See the results',
          section: 'data',
          file: 'scenarios/data/synthesized-cell-morphology/browse/browse.spec.ts',
          line: 122,
          project: 'private',
          error: 'Error: expect(locator).toBeVisible() failed',
          cause: 'entitycore did not answer GET /brain-atlas (net::ERR_FAILED)',
        },
      ],
      totalFailures: 1,
      services: [],
      features: [],
    });

    const found: string[] = [];
    walk(card, found);
    expect(found).toContain('⚪ Backend or environment · 1');
    expect(found).toContain(
      'Likely cause: entitycore did not answer GET /brain-atlas (net::ERR_FAILED)'
    );
    expect(found).not.toContain('🔴 Failed · 1');
  });

  test('names one error once, with every test it failed, and counts what is held back', () => {
    const summary: Summary = {
      ...buildSummary({ suites: [], stats: {} }),
      passed: 18,
      failed: 8,
      skipped: 2,
      totalFailures: 8,
      failures: [
        ...Array.from({ length: 5 }, (_, index) => ({
          title: `Data › boom ${index}`,
          section: 'data',
          file: 'scenarios/data/morphology/morphology.spec.ts',
          line: index,
          project: 'private',
          error: 'timeout',
        })),
        {
          title: 'Workflows › boom',
          section: 'workflows',
          file: 'scenarios/workflows/scan/scan.spec.ts',
          line: 7,
          project: 'private',
          error: 'expected 201, got 500',
        },
      ],
      features: [
        {
          name: 'Morphology',
          section: 'data',
          passed: 4,
          failed: 7,
          flaky: 0,
          skipped: 1,
          durationMs: 1,
        },
        {
          name: 'Home',
          section: 'site',
          passed: 10,
          failed: 0,
          flaky: 1,
          skipped: 1,
          durationMs: 1,
        },
        {
          name: 'Scan config',
          section: 'workflows',
          passed: 4,
          failed: 1,
          flaky: 0,
          skipped: 0,
          durationMs: 1,
        },
      ],
    };

    const found: string[] = [];
    walk(buildCard(summary), found);

    expect(found).toContain('🔴 Failed · 6');
    expect(found).toContain('5× timeout');
    expect(found).toContain('expected 201, got 500');
    expect(found.filter((item) => item.startsWith('✗ Data'))).toHaveLength(5);
    expect(found).toContain('✗ Workflows › boom · scenarios/workflows/scan/scan.spec.ts:7');
    expect(found).toContain('…and 2 more in the report.');
  });

  test('keeps a failure that belongs to no section', () => {
    const found: string[] = [];
    walk(
      buildCard({
        ...buildSummary({ suites: [], stats: {} }),
        failed: 1,
        totalFailures: 1,
        failures: [
          {
            title: 'global setup › signs in',
            section: '',
            file: 'setup/auth.setup.ts',
            line: 12,
            project: 'setup',
            error: 'Error: 401 from the token endpoint',
          },
        ],
      }),
      found
    );

    expect(found).toContain('✗ global setup › signs in · setup/auth.setup.ts:12');
    expect(found).toContain('Error: 401 from the token endpoint');
  });

  test('tells a new failure from one the last run already had', () => {
    const card = buildCard(
      {
        ...buildSummary({ suites: [], stats: {} }),
        failed: 2,
        totalFailures: 2,
        failures: [failure('A › old'), failure('A › fresh')],
      },
      'full',
      [],
      {
        run: '2026-12-18-13h44-staging',
        ids: new Set(['private › scenarios/data/a/a.spec.ts › A › old']),
      }
    );
    const found: string[] = [];
    walk(card, found);

    expect(found.indexOf('🔴 New since the last run · 1')).toBeLessThan(
      found.indexOf('🟠 Already failing in the last run · 1')
    );
    expect(found.indexOf('✗ A › fresh · scenarios/data/a/a.spec.ts:1')).toBeLessThan(
      found.indexOf('🟠 Already failing in the last run · 1')
    );
    expect(found.join('\n')).toContain('compared with 2026-12-18-13h44-staging');
  });

  test('says how many of the failures it does not name are new', () => {
    const found: string[] = [];
    walk(
      buildCard(
        {
          ...buildSummary({ suites: [], stats: {} }),
          failed: 3,
          totalFailures: 3,
          failures: [failure('A › listed')],
          failedIds: [
            'private › scenarios/data/a/a.spec.ts › A › listed',
            'hidden-old',
            'hidden-new',
          ],
        },
        'full',
        [],
        { run: 'r', ids: new Set(['hidden-old']) }
      ),
      found
    );
    expect(found).toContain('…and 2 more in the report, 1 of them new.');
  });

  test('keeps one error with two different causes as two lines', () => {
    const found: string[] = [];
    walk(
      buildCard({
        ...buildSummary({ suites: [], stats: {} }),
        failed: 2,
        totalFailures: 2,
        failures: [
          { ...failure('A › one'), cause: 'The task failed: out of memory' },
          { ...failure('A › two'), cause: 'The task failed: bad input' },
        ],
      }),
      found
    );
    expect(found).toContain('Likely cause: The task failed: out of memory');
    expect(found).toContain('Likely cause: The task failed: bad input');
    expect(found).not.toContain('2× Error: boom');
  });

  test('keeps a test that passed on a retry apart from the red ones', () => {
    const found: string[] = [];
    walk(
      buildCard({
        ...buildSummary({ suites: [], stats: {} }),
        flaky: 1,
        totalFailures: 1,
        failures: [
          {
            title: 'Atlas › switch',
            section: 'data',
            file: 'scenarios/data/atlas/atlas.spec.ts',
            line: 3,
            project: 'private',
            error: 'Error: click never took',
            flaky: true,
          },
        ],
      }),
      found
    );
    expect(found).toContain('🟡 Flaky: passed on a retry · 1');
    expect(found).not.toContain('🔴 Failed · 1');
  });

  test('renders no feature tables, however many features ran', () => {
    const summary = buildSummary(
      {
        suites: [
          {
            title: 'Data page',
            specs: [
              {
                title: 'shows types',
                file: 'scenarios/data/overview/overview.spec.ts',
                tests: [{ status: 'expected', results: [{ status: 'passed', duration: 1_000 }] }],
              },
            ],
          },
          {
            title: 'Home page',
            specs: [
              {
                title: 'shows the landing page',
                file: 'scenarios/site/home/home.spec.ts',
                tests: [{ status: 'expected', results: [{ status: 'passed', duration: 2_000 }] }],
              },
            ],
          },
        ],
        stats: { expected: 2, unexpected: 0, flaky: 0, skipped: 0, duration: 3_000 },
      },
      [],
      {}
    );

    const card = buildCard(summary);

    expect(summary.features).toHaveLength(2);
    expect(collect(card, (node) => node.type === 'Action.ToggleVisibility')).toEqual([]);
    expect(collect(card, (node) => node.type === 'Table')).toEqual([]);

    const found: string[] = [];
    walk(card, found);
    for (const feature of summary.features) expect(found).not.toContain(feature.name);
  });
});

function summaryWith(sectionCount: number, featuresPerSection: number): Summary {
  const features = [];
  for (let s = 0; s < sectionCount; s += 1) {
    for (let f = 0; f < featuresPerSection; f += 1) {
      features.push({
        name: `Feature ${s}-${f} with a fairly long descriptive name`,
        section: `section-${s}`,
        passed: 3,
        failed: 0,
        flaky: 0,
        skipped: 0,
        durationMs: 4_000,
      });
    }
  }

  return {
    passed: features.length * 3,
    failed: 0,
    flaky: 0,
    skipped: 0,
    durationMs: 60_000,
    environment: 'staging',
    baseUrl: 'https://staging.example',
    browser: 'chromium',
    commit: 'abcdef1234',
    runUrl: '',
    reportUrl: '',
    trigger: 'Scheduled',
    failures: [],
    totalFailures: 0,
    services: [{ key: 'entitycore', label: 'Entity core', version: '1.2.3', status: 'healthy' }],
    features,
  };
}

describe('buildCardWithinLimit', () => {
  test('keeps full detail while it fits', () => {
    const { detail, bytes } = buildCardWithinLimit(summaryWith(2, 2));

    expect(detail).toBe('full');
    expect(bytes).toBeLessThanOrEqual(TEAMS_PAYLOAD_LIMIT);
  });

  test('a run with every feature in it still fits, now the tables are gone', () => {
    const { detail, bytes } = buildCardWithinLimit(summaryWith(30, 8));

    expect(detail).toBe('full');
    expect(bytes).toBeLessThanOrEqual(TEAMS_PAYLOAD_LIMIT);
  });

  test('drops detail rather than exceeding the Teams limit', () => {
    const big: Summary = {
      ...summaryWith(1, 1),
      failed: 400,
      totalFailures: 400,
      failures: Array.from({ length: 400 }, (_, index) => ({
        title: `Data › a test with a long enough name to count, number ${index}`,
        section: 'data',
        file: `scenarios/data/case-${index}/case.spec.ts`,
        line: index,
        project: 'private',
        error: 'Error: expect(locator).toBeVisible() failed',
      })),
    };

    expect(JSON.stringify(buildCard(big, 'full')).length).toBeGreaterThan(TEAMS_PAYLOAD_LIMIT);

    const { detail, bytes, card } = buildCardWithinLimit(big);
    expect(detail).toBe('summary');
    expect(bytes).toBeLessThanOrEqual(TEAMS_PAYLOAD_LIMIT);
    const found: string[] = [];
    walk(card, found);
    expect(found).toContain('400× Error: expect(locator).toBeVisible() failed');
  });
});

describe('buildPosts', () => {
  test('is one post: the counts, the services and the failures', () => {
    const posts = buildPosts(summaryWith(3, 2));

    expect(posts.map((post) => post.label)).toEqual(['summary']);

    const found: string[] = [];
    walk(posts[0]?.message, found);
    expect(found).toContain('Entity core');
    expect(found).not.toContain('Feature');
  });

  test('names no feature, however many ran', () => {
    const summary = summaryWith(1, 120);
    const posts = buildPosts(summary);

    expect(posts).toHaveLength(1);
    expect(posts[0]?.bytes).toBeLessThanOrEqual(TEAMS_PAYLOAD_LIMIT);

    const rendered: string[] = [];
    walk(posts[0]?.message, rendered);
    for (const feature of summary.features) expect(rendered).not.toContain(feature.name);
  });
});

const threadEnv = {
  TEAMS_THREAD_KEY: '2026-09-18-schedule-1fe9550',
  E2E_ENVIRONMENT: 'staging',
  E2E_SUITE: 'Regular',
  E2E_SUITES: 'regular, slow',
  GITHUB_SHA: '1fe9550cafebabe',
  GITHUB_EVENT_NAME: 'schedule',
  GITHUB_SERVER_URL: 'https://github.com',
  GITHUB_REPOSITORY: 'openbraininstitute/obi-e2e',
  GITHUB_RUN_ID: '42',
};

function factsOf(card: unknown): unknown[] {
  return (collect(card, (node) => node.type === 'FactSet')[0]?.facts ?? []) as unknown[];
}

describe('buildParentCard', () => {
  test('ends the facts with the token the flow replaces, comma included', () => {
    expect(JSON.stringify(buildParentCard(threadEnv))).toContain(',"{{BADGES}}"');
  });

  test('carries the data the whole thread is about', () => {
    const facts = factsOf(buildParentCard(threadEnv));

    expect(facts.slice(0, 4)).toEqual([
      { title: 'Run', value: '2026-09-18-schedule-1fe9550' },
      { title: 'Trigger', value: 'Scheduled' },
      // Without a release, the only commit shown is the one of this repository.
      { title: 'e2e-commit', value: '1fe9550' },
      { title: 'Suites', value: 'regular, slow' },
    ]);
    expect(facts[4]).toMatchObject({ title: 'Started' });
    expect((facts[4] as { value: string }).value).toMatch(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2} UTC$/);
    // The token is in the badge row below, not in the facts.
    expect(facts).not.toContain('{{BADGES}}');
  });

  test('shows the environment as a tag, the way the Finished row shows a suite', () => {
    const row = collect(
      buildParentCard(threadEnv),
      (node) =>
        Array.isArray(node.items) &&
        (node.items[0] as { text?: string } | undefined)?.text === 'Environment'
    )[0] as { items: unknown[] };

    expect(row.items).toHaveLength(2);
    expect(row.items[1]).toMatchObject({ type: 'Badge', text: 'staging', style: 'Accent' });
    expect(factsOf(buildParentCard(threadEnv))).not.toContainEqual(
      expect.objectContaining({ title: 'Environment' })
    );
  });

  test('ends the badge row with the token, after its label', () => {
    const row = collect(
      buildParentCard(threadEnv),
      (node) => Array.isArray(node.items) && node.items.includes('{{BADGES}}')
    )[0] as { items: unknown[] };

    expect(row.items).toHaveLength(2);
    expect(row.items[0]).toMatchObject({ type: 'TextBlock', text: 'Finished' });
    expect(row.items.at(-1)).toBe('{{BADGES}}');
  });

  test("keeps the release commit apart from this repository's", () => {
    const facts = factsOf(
      buildParentCard({
        ...threadEnv,
        E2E_RELEASE: '2026.09.18.1',
        E2E_RELEASE_COMMIT: 'deadbee1234567',
      })
    );

    expect(facts).toContainEqual({ title: 'Commit', value: 'deadbee' });
    expect(facts).toContainEqual({ title: 'e2e-commit', value: '1fe9550' });
  });

  test('links the release when the dispatch carried its page', () => {
    const card = buildParentCard({
      ...threadEnv,
      E2E_RELEASE: '2026.09.18.1',
      E2E_RELEASE_URL:
        'https://github.com/openbraininstitute/core-web-app/releases/tag/2026.09.18.1',
    }) as { actions: { title: string; url: string }[] };

    expect(card.actions.map((action) => action.title)).toEqual([
      'Open run and report',
      'Open the release',
    ]);
    expect(card.actions[1]?.url).toContain('/releases/tag/2026.09.18.1');
  });

  test('has no release button when the run is not a release', () => {
    const card = buildParentCard(threadEnv) as { actions: unknown[] };
    expect(card.actions).toHaveLength(1);
  });

  test('names the release only when the run carried a tag', () => {
    expect(factsOf(buildParentCard({ ...threadEnv, E2E_RELEASE: 'v1.2.3' }))).toContainEqual({
      title: 'Release',
      value: 'v1.2.3',
    });
    expect(factsOf(buildParentCard(threadEnv))).not.toContainEqual(
      expect.objectContaining({ title: 'Release' })
    );
  });

  test('says where and what started it, and links the run', () => {
    const card = buildParentCard(threadEnv) as {
      actions: { type: string; url: string }[];
    };

    // The deployment appears twice: in the header, and in the Environment row.
    expect(collect(card, (node) => node.type === 'Badge').map((item) => item.text)).toEqual([
      'staging',
      'Scheduled',
      'staging',
    ]);
    expect(card.actions).toHaveLength(1);
    expect(card.actions[0]).toMatchObject({
      type: 'Action.OpenUrl',
      url: 'https://github.com/openbraininstitute/obi-e2e/actions/runs/42',
    });
  });

  test('drops the action when nothing tells it where the run lives', () => {
    const card = buildParentCard({ TEAMS_THREAD_KEY: 'key' }) as { actions: unknown[] };
    expect(card.actions).toEqual([]);
  });
});

describe('buildBadge', () => {
  const clean: Summary = { ...buildSummary({ suites: [], stats: {} }), passed: 248 };

  test('names the suite and its verdict, and puts the counts in the tooltip', () => {
    const chip = JSON.parse(buildBadge({ ...clean, durationMs: 41 * 60_000 }, 'Regular'));
    expect(chip).toMatchObject({
      type: 'Badge',
      text: 'Regular · passed',
      style: 'Good',
      tooltip: '248 passed · 0 failed · 41m 0s',
    });
  });

  test('mentions flakes only when there were some', () => {
    expect(JSON.parse(buildBadge(clean, 'Regular')).tooltip).not.toContain('flaky');
    expect(JSON.parse(buildBadge({ ...clean, flaky: 2 }, 'Regular')).tooltip).toContain('2 flaky');
  });

  test('colours by outcome', () => {
    expect(JSON.parse(buildBadge(clean, 'Regular')).style).toBe('Good');
    expect(JSON.parse(buildBadge({ ...clean, flaky: 2 }, 'Regular')).style).toBe('Warning');
    expect(JSON.parse(buildBadge({ ...clean, failed: 5 }, 'Slow')).style).toBe('Attention');
  });

  test('counts the failures of a failing run', () => {
    const chip = JSON.parse(buildBadge({ ...clean, passed: 3, failed: 5 }, 'Slow'));
    expect(chip.tooltip).toContain('5 failed');
    expect(chip.text).toBe('Slow · 5 failed');
  });

  test('says how many failures are new when it knows the last run', () => {
    const summary = { ...clean, failed: 3, failedIds: ['a', 'b', 'c'] };
    const previous = { run: 'r', ids: new Set(['a', 'b']) };
    expect(JSON.parse(buildBadge(summary, 'Regular', previous)).text).toBe(
      'Regular · 1 new · 2 known'
    );
    expect(
      JSON.parse(buildBadge(summary, 'Regular', { run: 'r', ids: new Set(['a', 'b', 'c']) })).text
    ).toBe('Regular · 3 known');
  });

  test('keeps a click the app ignored with the app, not the backend', () => {
    const ignored = {
      ...failure('A › click'),
      error: 'Error: The click never took: the page did not answer it.',
    };
    const groups = groupFailures([ignored], { run: 'r', ids: new Set() });
    expect(groups.get('new')).toHaveLength(1);
    expect(groups.get('backend')).toHaveLength(0);
  });

  test('counts a backend failure apart, as the card groups it', () => {
    const outage = {
      ...failure('A › outage'),
      cause: 'entitycore did not answer GET /x (net::ERR_FAILED)',
    };
    const summary = {
      ...clean,
      failed: 2,
      failures: [failure('A › old'), outage],
      failedIds: ['private › scenarios/data/a/a.spec.ts › A › old'],
      backendIds: ['private › scenarios/data/a/a.spec.ts › A › outage'],
    };
    const previous = { run: 'r', ids: new Set(['private › scenarios/data/a/a.spec.ts › A › old']) };
    expect(JSON.parse(buildBadge(summary, 'Regular', previous)).text).toBe(
      'Regular · 1 known · 1 backend'
    );
  });

  test('does not call a missing report a pass', () => {
    const chip = JSON.parse(buildBadge({ ...clean, passed: 0, noResults: true }, 'Slow'));
    expect(chip.style).toBe('Warning');
    expect(chip.text).toBe('Slow · no results');
    expect(chip.tooltip).toContain('No results');
    expect(chip.tooltip).not.toContain('passed');
  });
});

describe('buildThreadPayload', () => {
  test('sends one bare adaptive card, the summary', () => {
    const { cards } = buildThreadPayload(summaryWith(2, 2));

    expect(cards).toHaveLength(1);
    for (const card of cards) {
      expect((card as { type?: string }).type).toBe('AdaptiveCard');
    }

    const first: string[] = [];
    walk(cards[0], first);
    expect(first).toContain('Entity core');
  });

  test('a result carries the key, the parent and this suite alone', () => {
    const payload = buildThreadPayload(summaryWith(2, 2), threadEnv);

    expect(payload.key).toBe('2026-09-18-schedule-1fe9550');
    expect(payload.parent).toContain(',"{{BADGES}}"');
    expect(JSON.parse(payload.badge)).toMatchObject({ type: 'Badge', text: 'Regular · passed' });
    expect(payload.cards).toHaveLength(1);
  });

  test('an announce has the same shape with nothing to report yet', () => {
    const payload = buildThreadPayload(null, threadEnv);

    expect(payload.key).toBe('2026-09-18-schedule-1fe9550');
    expect(payload.parent).toContain('"2026-09-18-schedule-1fe9550"');
    expect(payload.badge).toBe('');
    expect(payload.cards).toEqual([]);
  });
});

describe('buildStoppedPayload', () => {
  const newRun = 'https://github.com/openbraininstitute/obi-e2e/actions/runs/43';
  const stagingEnv = { ...threadEnv, E2E_APP_VERSION: '2026.10.16.1, built 2026-10-16 07:55 UTC' };
  const moved = '2026.10.16.2, built 2026-10-16 13:10 UTC';

  test('says which build the run started on, which replaced it, and links the new run', () => {
    const payload = buildStoppedPayload(moved, newRun, stagingEnv);

    expect(payload.key).toBe('2026-09-18-schedule-1fe9550');
    expect(payload.parent).toContain(',"{{BADGES}}"');
    expect(JSON.parse(payload.badge)).toMatchObject({
      type: 'Badge',
      text: 'Regular',
      tooltip: 'Stopped: staging moved to a new build',
    });
    expect(payload.cards).toHaveLength(1);

    const words: string[] = [];
    walk(payload.cards[0], words);
    expect(words).toContain('Stopped: staging moved to a new build');
    expect(words).toContain('⚡ Regular');
    expect(words.join(' ')).toContain(`started on ${stagingEnv.E2E_APP_VERSION}`);
    expect(words.join(' ')).toContain(`now serves ${moved}`);
    expect(collect(payload.cards[0], (node) => node.url === newRun)).toHaveLength(1);
  });

  test('a preview run says a newer main replaced it', () => {
    const payload = buildStoppedPayload(moved, newRun, {
      ...stagingEnv,
      E2E_ENVIRONMENT: 'preview',
    });
    expect(JSON.parse(payload.badge).tooltip).toBe('Stopped: replaced by a newer main');
  });

  test('with no new run, it says so and links nothing new', () => {
    const payload = buildStoppedPayload(moved, '', stagingEnv);

    const words: string[] = [];
    walk(payload.cards[0], words);
    expect(words).toContain('No run was started for the new build. Start one by hand to test it.');
    expect(collect(payload.cards[0], (node) => node.title === 'Open the new run')).toHaveLength(0);
  });

  test('a run a newer push to main replaced says so, and links that run', () => {
    const payload = buildStoppedPayload('', newRun, {
      ...stagingEnv,
      E2E_ENVIRONMENT: 'preview',
      E2E_STOPPED_WHY: 'pushed',
    });

    expect(JSON.parse(payload.badge).tooltip).toBe(
      'Stopped: replaced by a newer push to obi-e2e main'
    );
    const words: string[] = [];
    walk(payload.cards[0], words);
    expect(words).toContain('That run reports in a thread of its own.');
    expect(collect(payload.cards[0], (node) => node.url === newRun)).toHaveLength(1);
  });

  test('the parent card names the build the run started on', () => {
    expect(JSON.stringify(buildParentCard(stagingEnv))).toContain(
      '"title":"Build","value":"2026.10.16.1, built 2026-10-16 07:55 UTC"'
    );
  });
});

const huge = (length: number, prefix: string) => prefix + 'x'.repeat(length);

describe('payload limits', () => {
  const pathological: Summary = {
    passed: 0,
    failed: 5,
    flaky: 0,
    skipped: 0,
    durationMs: 1_000,
    environment: 'staging',
    baseUrl: huge(300, 'https://'),
    browser: 'chromium',
    commit: 'abcdef1234',
    runUrl: '',
    reportUrl: '',
    trigger: 'Scheduled',
    failures: Array.from({ length: 20 }, (_, index) => ({
      title: huge(4_000, `title-${index}`),
      section: ['data', 'workflows', 'virtual-labs', 'site'][index % 4] as string,
      file: huge(500, 'path/'),
      line: 1,
      project: 'private',
      error: huge(4_000, `error-${String.fromCharCode(97 + index)}`),
      cause: huge(3_000, `cause-${index}`),
    })),
    totalFailures: 20,
    services: Array.from({ length: 12 }, (_, index) => ({
      key: `service-${index}`,
      label: huge(200, 'service'),
      version: huge(100, 'version'),
      status: 'down' as const,
      problem: huge(3_000, 'boom'),
    })),
    features: Array.from({ length: 200 }, (_, index) => ({
      name: huge(30_000, `feature-${index}`),
      section: 'data',
      passed: 1,
      failed: 0,
      flaky: 0,
      skipped: 0,
      durationMs: 1_000,
    })),
  };

  test('no single card exceeds the limit, however long the content', () => {
    for (const post of buildPosts(pathological)) {
      expect(post.bytes).toBeLessThanOrEqual(TEAMS_PAYLOAD_LIMIT);
    }
  });

  test('the single card mode also stays under the limit', () => {
    const { bytes } = buildCardWithinLimit(pathological);
    expect(bytes).toBeLessThanOrEqual(TEAMS_PAYLOAD_LIMIT);
  });

  test('long text is clamped rather than dropped', () => {
    const found: string[] = [];
    walk(buildPosts(pathological)[0]?.message, found);
    expect(found.some((item) => item.includes('…'))).toBe(true);
  });
});

function spentSummary(credits: Summary['credits'], failed = 0): Summary {
  return { ...buildSummary({ suites: [], stats: {} }), failed, credits };
}

describe('parseMentions', () => {
  test('reads a name and the address behind it', () => {
    expect(parseMentions('Ada Lovelace <ada@example.org>')).toEqual([
      { name: 'Ada Lovelace', id: 'ada@example.org' },
    ]);
  });

  test('reads several, however they are spaced', () => {
    expect(parseMentions(' Ada <a@x.org> ,Alan  <b@x.org>')).toEqual([
      { name: 'Ada', id: 'a@x.org' },
      { name: 'Alan', id: 'b@x.org' },
    ]);
  });

  test('drops an entry with no address and keeps the others', () => {
    expect(parseMentions('Ada, Alan <b@x.org>')).toEqual([{ name: 'Alan', id: 'b@x.org' }]);
  });

  test('is empty when nothing is configured', () => {
    expect(parseMentions(undefined)).toEqual([]);
    expect(parseMentions('  ')).toEqual([]);
  });
});

describe('credits on the card', () => {
  test('tags the named people when the lab cannot pay', () => {
    const card = buildCard(
      spentSummary({ required: 2000, problem: 'The lab holds 12 credits.' }, 0),
      'full',
      [{ name: 'Ada', id: 'ada@example.org' }]
    );

    const content = (card.attachments[0] as { content: Record<string, unknown> }).content;
    expect(JSON.stringify(content)).toContain('<at>Ada</at>');
    expect((content.msteams as { entities?: unknown[] }).entities).toEqual([
      { type: 'mention', text: '<at>Ada</at>', mentioned: { id: 'ada@example.org', name: 'Ada' } },
    ]);
  });

  test('tags nobody when the money was not the problem', () => {
    const card = buildCard(
      spentSummary({ required: 2000, assigned: 2000, remaining: 1200 }, 1),
      'full',
      [{ name: 'Ada', id: 'ada@example.org' }]
    );

    const content = (card.attachments[0] as { content: Record<string, unknown> }).content;
    expect((content.msteams as { entities?: unknown[] }).entities).toBeUndefined();
    expect(JSON.stringify(content)).not.toContain('<at>');
  });

  test('shows the credits as a bill: added, minus spent, is what is left', () => {
    const card = buildCard(
      spentSummary({
        required: 2000,
        assigned: 2000,
        spent: 1636.2,
        remaining: 363.8,
        reversed: 'ok',
        returned: 363.8,
      })
    );
    expect(panelRows(card, 'Credits')).toEqual([
      ['Added', '2,000', undefined],
      ['Spent', '− 1,636.2', 'Warning'],
      ['Left', '= 363.8', 'Good'],
    ]);
  });

  test('shows a dash for an amount the teardown never read', () => {
    const card = buildCard(spentSummary({ required: 2000, assigned: 2000 }));
    expect(panelRows(card, 'Credits').map(([, value]) => value)).toEqual(['2,000', '—', '—']);
  });

  test('has no credits table when the run was given none', () => {
    const card = buildCard(spentSummary(undefined));
    expect(panelRows(card, 'Credits')).toEqual([]);
    expect(panelRows(card, 'Tests')).toHaveLength(4);
  });
});

test('gives each result its own colour', () => {
  const counts = { passed: 369, failed: 1, flaky: 2, skipped: 16 };
  const card = buildCard({ ...buildSummary({ suites: [], stats: {} }), ...counts });
  expect(panelRows(card, 'Tests')).toEqual([
    ['🟢 Passed', '369', 'Good'],
    ['🔴 Failed', '1', 'Attention'],
    ['🟠 Flaky', '2', 'Warning'],
    ['🔵 Skipped', '16', 'Accent'],
  ]);
});

function barIn(card: unknown): Record<string, unknown> | undefined {
  return collect(card, (node) => node.type === 'Chart.HorizontalBar.Stacked')[0];
}

function slices(card: unknown): unknown {
  return (barIn(card)?.data as { data: unknown[] }[] | undefined)?.[0]?.data;
}

describe('the credits bar', () => {
  test('stays off when everything went back to the lab', () => {
    const card = buildCard(
      spentSummary({
        required: 2000,
        assigned: 2000,
        spent: 812.5,
        remaining: 1187.5,
        reversed: 'ok',
        returned: 1187.5,
      })
    );

    expect(barIn(card)).toBeUndefined();
  });

  test('shows what a failed transfer stranded', () => {
    const card = buildCard(
      spentSummary({
        required: 2000,
        assigned: 2000,
        spent: 500,
        remaining: 1500,
        reversed: 'failed',
        returned: 0,
      })
    );

    expect(barIn(card)?.title).toBe('Credits · 2000 assigned');
    expect(slices(card)).toEqual([
      { legend: 'Spent', value: 500, color: 'neutral' },
      { legend: 'Returned to the lab', value: 0, color: 'good' },
      { legend: 'Stranded', value: 1500, color: 'attention' },
    ]);
    const found: string[] = [];
    walk(card, found);
    expect(found).toContain('1500 credits were not returned to the lab.');
  });

  test('counts an unfinished teardown as stranded', () => {
    const card = buildCard(spentSummary({ required: 2000, assigned: 2000, remaining: 900 }));
    expect(slices(card)).toEqual([
      { legend: 'Spent', value: 1100, color: 'neutral' },
      { legend: 'Returned to the lab', value: 0, color: 'good' },
      { legend: 'Stranded', value: 900, color: 'attention' },
    ]);
  });

  test('trusts a successful transfer that recorded no amount', () => {
    const card = buildCard(
      spentSummary({ required: 2000, assigned: 2000, remaining: 900, reversed: 'ok' })
    );
    expect(barIn(card)).toBeUndefined();
  });

  test('draws nothing before the teardown has read the balance', () => {
    expect(barIn(buildCard(spentSummary({ required: 2000, assigned: 2000 })))).toBeUndefined();
  });

  test('draws nothing when the lab could not pay in the first place', () => {
    expect(
      barIn(buildCard(spentSummary({ required: 2000, problem: 'no credits' })))
    ).toBeUndefined();
  });

  test('tells a host that cannot draw it to drop it', () => {
    const card = buildCard(spentSummary({ required: 2000, assigned: 2000, remaining: 900 }));
    expect(barIn(card)?.fallback).toBe('drop');
  });
});

describe('the header', () => {
  const card = buildCard({
    ...buildSummary({ suites: [], stats: {} }, [], {
      E2E_ENVIRONMENT: 'production',
      PLAYWRIGHT_BROWSER: 'firefox',
      GITHUB_EVENT_NAME: 'schedule',
    }),
    passed: 4,
    flaky: 1,
  });

  const badges = collect(card, (node) => node.type === 'Badge');

  test('says how it ended and where; the browser and trigger are on the parent', () => {
    expect(badges.map((item) => item.text)).toEqual(['Flaky', 'production']);
  });

  test('names the suite in the title and in the first tag', () => {
    for (const [suite, tag] of [
      ['Regular', '⚡ Regular'],
      ['Slow', '🐢 Slow'],
    ] as const) {
      const named = buildCard({
        ...buildSummary({ suites: [], stats: {} }, [], { E2E_ENVIRONMENT: 'preview' }),
        passed: 1,
        suite,
      });
      const found: string[] = [];
      walk(named, found);
      expect(found).toContain(`${suite} tests · preview`);
      expect(collect(named, (node) => node.type === 'Badge').map((item) => item.text)).toEqual([
        tag,
        'Passed',
        'preview',
      ]);
    }
  });

  test('gives the outcome the loudest chip', () => {
    expect(badges[0]).toMatchObject({ style: 'Warning', appearance: 'Filled' });
    for (const item of badges.slice(1)) expect(item.appearance).toBe('Tint');
  });

  test('falls back to text where Badge is not an element', () => {
    for (const item of badges) {
      expect(item.fallback).toMatchObject({ type: 'TextBlock', text: item.text as string });
    }
  });

  test('lays the chips out as a row that wraps', () => {
    expect(collect(card, (node) => node.type === 'Layout.Flow')).toHaveLength(1);
  });
});

/** Replaces `fetch` with a report site that holds these files, by path. */
function site(files: Record<string, unknown>): void {
  globalThis.fetch = (async (url: string | URL | Request) => {
    const path = String(url).replace('https://site.example/', '');
    return path in files
      ? new Response(JSON.stringify(files[path]))
      : new Response('not found', { status: 404 });
  }) as typeof fetch;
}

describe('previousRun', () => {
  const realFetch = globalThis.fetch;
  afterEach(() => {
    globalThis.fetch = realFetch;
  });

  const env = { E2E_PAGES_URL: 'https://site.example/', E2E_ENVIRONMENT: 'staging' };

  test('reads the newest run of this environment, skipping one without this suite', async () => {
    site({
      'runs.json': [
        '2026-12-19-15h11-preview',
        '2026-12-19-14h34-staging',
        '2026-12-18-13h44-staging',
      ],
      'runs/2026-12-18-13h44-staging/slow/summary.json': { failures: [], failedIds: ['x'] },
    });

    const previous = await previousRun({ ...env, E2E_SUITE: 'Slow' });
    expect(previous?.run).toBe('2026-12-18-13h44-staging');
    expect([...(previous?.ids ?? [])]).toEqual(['x']);
  });

  test('falls back to the listed failures of a summary written before failedIds', async () => {
    site({
      'runs.json': ['2026-12-19-14h34-staging'],
      'runs/2026-12-19-14h34-staging/summary.json': {
        totalFailures: 2,
        failures: [
          { project: 'private', file: 'a.spec.ts', title: 'A › red' },
          { project: 'private', file: 'a.spec.ts', title: 'A › flaky', flaky: true },
        ],
      },
    });

    const previous = await previousRun({ ...env, E2E_SUITE: 'Regular' });
    expect([...(previous?.ids ?? [])]).toEqual(['private › a.spec.ts › A › red']);
  });

  test('skips a folder this same run wrote on an earlier attempt', async () => {
    site({
      'runs.json': ['2026-12-19-14h34-staging', '2026-12-18-13h44-staging'],
      'runs/2026-12-19-14h34-staging/summary.json': {
        runUrl: 'https://github.com/o/r/actions/runs/7',
        failures: [],
        failedIds: ['this-run'],
      },
      'runs/2026-12-18-13h44-staging/summary.json': {
        runUrl: 'https://github.com/o/r/actions/runs/6',
        failures: [],
        failedIds: ['last-run'],
      },
    });

    const previous = await previousRun({
      ...env,
      GITHUB_SERVER_URL: 'https://github.com',
      GITHUB_REPOSITORY: 'o/r',
      GITHUB_RUN_ID: '7',
    });
    expect(previous?.run).toBe('2026-12-18-13h44-staging');
  });

  test('skips a manual run that ran only some tests, and looks past regular-only folders', async () => {
    site({
      'runs.json': [
        '2026-12-19-16h00-staging',
        '2026-12-19-15h00-staging',
        '2026-12-19-14h00-staging',
        '2026-12-19-13h00-staging',
        '2026-12-19-12h00-staging',
      ],
      'runs/2026-12-19-16h00-staging/summary.json': {
        failures: [],
        failedIds: [],
        grep: '@credits',
      },
      'runs/2026-12-19-12h00-staging/summary.json': { failures: [], failedIds: ['full'] },
    });

    const previous = await previousRun({ ...env, E2E_SUITE: 'Regular' });
    expect(previous?.run).toBe('2026-12-19-12h00-staging');
  });

  test("finds a day's second run, and no other environment's", async () => {
    site({
      'runs.json': ['2026-12-19-14h34-preview', '2026-12-19-13h02-staging-1'],
      'runs/2026-12-19-13h02-staging-1/summary.json': { failures: [], failedIds: ['x'] },
    });
    expect((await previousRun({ ...env, E2E_SUITE: 'Regular' }))?.run).toBe(
      '2026-12-19-13h02-staging-1'
    );
  });

  test('gives no comparison when the last run listed only some of its failures', async () => {
    site({
      'runs.json': ['2026-12-19-14h34-staging'],
      'runs/2026-12-19-14h34-staging/summary.json': {
        totalFailures: 41,
        failures: [{ project: 'private', file: 'a.spec.ts', title: 'A › red' }],
      },
    });
    expect(await previousRun({ ...env, E2E_SUITE: 'Regular' })).toBeUndefined();
  });

  test('gives no comparison, and no error, when the site does not answer', async () => {
    globalThis.fetch = (async () => {
      throw new Error('offline');
    }) as unknown as typeof fetch;
    expect(await previousRun(env)).toBeUndefined();
    expect(await previousRun({})).toBeUndefined();
  });
});

test('a slow success is named on the card, which stays green', () => {
  const file = 'scenarios/workflows/a/a.spec.ts';
  const summary: Summary = {
    ...buildSummary({ stats: { expected: 1 } }, [], {}),
    slowRuns: [{ title: `${file} › A › late`, file, note: 'took 50 min' }],
  };
  const card = buildCard(summary);
  const found: string[] = [];
  walk(card, found);
  expect(found).toContain('⏳ Passed, but slow · 1');
  expect(found).toContain('A › late: took 50 min');
  expect(collect(card, (node) => node.style === 'attention')).toEqual([]);
  expect(buildBadge(summary, 'Slow')).toContain('passed');

  const without: string[] = [];
  walk(buildCard({ ...summary, slowRuns: undefined }), without);
  expect(without.join()).not.toContain('but slow');
});
