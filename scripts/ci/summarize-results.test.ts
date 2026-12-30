import { describe, expect, test } from 'bun:test';

import { duration } from '../../gh-web/src/data';
import {
  buildSummary,
  collectFailures,
  collectFeatures,
  collectSlowRuns,
  creditNotice,
  detectTrigger,
  errorLine,
  featureStatus,
  formatDuration,
  isBackend,
  passRate,
  testId,
  renderMarkdown,
  type Summary,
} from './summarize-results';

const suites = [
  {
    title: 'browse-morphology.spec.ts',
    file: 'scenarios/data/browse-morphology/browse-morphology.spec.ts',
    suites: [
      {
        title: 'Browse morphologies',
        specs: [
          {
            title: 'opens the listing',
            file: 'scenarios/data/browse-morphology/browse-morphology.spec.ts',
            tests: [{ status: 'expected', results: [{ status: 'passed', duration: 12_000 }] }],
          },
          {
            title: 'offers filters',
            file: 'scenarios/data/browse-morphology/browse-morphology.spec.ts',
            tests: [{ status: 'unexpected', results: [{ status: 'failed', duration: 8_000 }] }],
          },
        ],
      },
    ],
  },
  {
    title: 'home.spec.ts',
    file: 'scenarios/site/home/home.spec.ts',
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
  },
  {
    title: 'health.setup.ts',
    file: 'setup/health.setup.ts',
    specs: [
      {
        title: 'backend services are healthy',
        file: 'setup/health.setup.ts',
        tests: [{ status: 'expected', results: [{ status: 'passed', duration: 1_000 }] }],
      },
    ],
  },
];

describe('collectFeatures', () => {
  test('groups scenario specs and ignores setup', () => {
    const features = collectFeatures(suites);

    expect(features).toHaveLength(2);
    expect(features[0]).toMatchObject({
      name: 'Browse morphologies',
      section: 'data',
      passed: 1,
      failed: 1,
      durationMs: 20_000,
    });
    expect(features[1]).toMatchObject({
      name: 'Home page',
      section: 'site',
      passed: 1,
      failed: 0,
      durationMs: 3_000,
    });
  });
});

describe('errorLine', () => {
  // The messages of the 29 Dec preview run, without their colours and code frames.
  test('says what was expected and what the page showed', () => {
    expect(
      errorLine(
        'Error: \u001b[2mexpect(\u001b[22m\u001b[31mlocator\u001b[39m\u001b[2m).\u001b[22mtoHaveText\u001b[2m(\u001b[22m\u001b[32mexpected\u001b[39m\u001b[2m)\u001b[22m failed\n\n' +
          "Locator: getByTestId('data-grid-result-count')\n" +
          'Expected pattern: \u001b[32m/^0 results/\u001b[39m\n' +
          'Received string:  \u001b[31m"1 results"\u001b[39m\nTimeout: 30000ms\n'
      )
    ).toBe(`Expected /^0 results/, got "1 results": getByTestId('data-grid-result-count')`);
  });

  test('says which element is not on the page', () => {
    expect(
      errorLine(
        "Error: expect(locator).toBeVisible() failed\n\nLocator: getByTestId('workflow-category-filter')\n" +
          'Expected: visible\nTimeout: 30000ms\nError: element(s) not found\n'
      )
    ).toBe(`Not on the page: getByTestId('workflow-category-filter')`);
  });

  test('says what a step waited for when it timed out', () => {
    expect(
      errorLine(
        "TimeoutError: fill: Timeout 30000ms exceeded.\nCall log:\n  - waiting for getByTestId('picker')\n"
      )
    ).toBe(`TimeoutError: fill: Timeout 30000ms exceeded. Waiting for getByTestId('picker')`);
  });

  // Both messages are from the 29 Dec preview run, shortened.
  test('says the browser crashed', () => {
    const crash =
      'Error: async newContext: Target page, context or browser has been closed\nBrowser logs:\n\n' +
      '[pid=5982][err] Received signal 11 SEGV_MAPERR 000000000038\n';
    expect(errorLine(crash)).toBe('The browser crashed');
    // Closed without a crash: keep the original error.
    const closed = 'Error: async newContext: Target page, context or browser has been closed';
    expect(errorLine(closed)).toBe(closed);
  });

  test('says the page was too busy when a click never got its answer', () => {
    const waiting =
      'TimeoutError: click: Timeout 180000ms exceeded.\nCall log:\n' +
      "  - waiting for getByTestId('field').first().getByRole('button', { name: 'INH' })\n" +
      '    - locator resolved to <button title="INH">INH</button>\n' +
      '  - attempting click action\n' +
      '    - waiting for element to be visible, enabled and stable\n';
    expect(errorLine(`${waiting}\n\n   at fixtures/driver.ts:553`)).toBe(
      "The page was too busy to click within 180 s: getByRole('button', { name: 'INH' })"
    );
    // The page answered, so it was not busy: the button was disabled.
    expect(errorLine(`${waiting}    - element is not enabled\n`)).toStartWith('TimeoutError: ');
  });

  test('keeps an error that explains itself', () => {
    const own = 'Error: The click never took: the page did not answer it.';
    expect(errorLine(`${own}\n\nclick: Timeout 5000ms exceeded.\nExpected: visible`)).toBe(own);
  });
});

describe('feature helpers', () => {
  test('status and pass rate follow failed then flaky then skipped', () => {
    expect(featureStatus({ passed: 1, failed: 1, flaky: 0, skipped: 0 })).toBe('failed');
    expect(featureStatus({ passed: 1, failed: 0, flaky: 1, skipped: 0 })).toBe('flaky');
    expect(featureStatus({ passed: 0, failed: 0, flaky: 0, skipped: 2 })).toBe('skipped');
    expect(passRate({ passed: 4, failed: 1, flaky: 0 })).toBe('80%');
    expect(passRate({ passed: 0, failed: 0, flaky: 0 })).toBe('—');
    expect(passRate({ passed: 9, failed: 1, flaky: 0 })).toBe('90%');
  });

  test('a duration never shows 60 seconds, in the summary or on the dashboard', () => {
    for (const format of [formatDuration, duration]) {
      expect(format(119_600)).toBe('2m 0s');
      expect(format(59_700)).toBe('1m 0s');
      expect(format(471_000)).toBe('7m 51s');
      expect(format(51_000)).toBe('51s');
    }
  });

  test('formatDuration and detectTrigger', () => {
    expect(formatDuration(51_000)).toBe('51s');
    expect(formatDuration(471_000)).toBe('7m 51s');
    expect(detectTrigger('schedule')).toBe('Scheduled');
    expect(detectTrigger('workflow_dispatch')).toBe('Manual');
    // A run restarted on a new build has the version of that build.
    expect(detectTrigger('workflow_dispatch', '2026.10.16.2')).toBe('Release');
    expect(detectTrigger('push')).toBe('On deploy');
  });

  // The first argument defaults to GITHUB_EVENT_NAME, so `undefined` does not mean "no event". CI
  // sets the variable, so remove it for this test.
  test('detectTrigger falls back to Local when no event name is set', () => {
    const before = { github: process.env.GITHUB_EVENT_NAME, e2e: process.env.E2E_EVENT };
    delete process.env.GITHUB_EVENT_NAME;
    delete process.env.E2E_EVENT;
    try {
      expect(detectTrigger()).toBe('Local');
    } finally {
      if (before.github === undefined) delete process.env.GITHUB_EVENT_NAME;
      else process.env.GITHUB_EVENT_NAME = before.github;
      if (before.e2e === undefined) delete process.env.E2E_EVENT;
      else process.env.E2E_EVENT = before.e2e;
    }
  });
});

describe('buildSummary', () => {
  test('includes services, features and trigger from the environment', () => {
    const summary = buildSummary(
      { suites, stats: { expected: 2, unexpected: 1, flaky: 0, skipped: 0, duration: 24_000 } },
      [{ key: 'entitycore', label: 'Entity core', version: '1.2.3', status: 'healthy' }],
      {
        E2E_ENVIRONMENT: 'staging',
        E2E_BASE_URL: 'https://staging.example',
        PLAYWRIGHT_BROWSER: 'chromium',
        GITHUB_SHA: 'abcdef123456',
        GITHUB_EVENT_NAME: 'schedule',
      }
    );

    expect(summary.trigger).toBe('Scheduled');
    expect(summary.services).toHaveLength(1);
    expect(summary.features).toHaveLength(2);
    expect(summary.failed).toBe(1);
    expect(summary.commit).toBe('abcdef123456');
  });

  test('files a preview run as preview, under the commit of the tests it ran', () => {
    const summary = buildSummary(
      {
        suites,
        stats: { expected: 1, unexpected: 0, flaky: 0, skipped: 0, duration: 1_000 },
        config: { metadata: { environment: 'staging' } },
      },
      [],
      { E2E_ENVIRONMENT: 'preview', E2E_COMMIT: 'release1234', GITHUB_SHA: 'main5678' }
    );

    expect(summary.environment).toBe('preview');
    expect(summary.commit).toBe('release1234');
    expect(summary.grep).toBeUndefined();
    expect(buildSummary({ suites, stats: {} }, [], { E2E_GREP: '@credits' }).grep).toBe('@credits');
  });

  test('lists every red test by id, the app apart from the backend, past the cap', () => {
    const file = 'scenarios/data/a/a.spec.ts';
    const spec = (title: string, status: string, message: string, result = 'failed') => ({
      title,
      file,
      tests: [
        { status, projectName: 'private', results: [{ status: result, error: { message } }] },
      ],
    });
    const red = Array.from({ length: 6 }, (_, index) =>
      spec(`app ${index}`, 'unexpected', 'Error: expect(locator).toBeVisible() failed')
    );
    const summary = buildSummary(
      {
        suites: [
          {
            title: file,
            file,
            suites: [
              {
                title: 'A',
                specs: [
                  ...red,
                  spec('outage', 'unexpected', 'page.goto: net::ERR_CONNECTION_RESET'),
                  spec('retried', 'flaky', 'Error: boom'),
                ],
              },
            ],
          },
        ],
        stats: { expected: 0, unexpected: 7, flaky: 1, skipped: 0, duration: 1_000 },
      },
      [],
      {}
    );

    const id = (title: string) =>
      testId({ project: 'private', file, title: `${file} › A › ${title}` });
    expect(summary.failures.length).toBeLessThan(8);
    expect(summary.failedIds).toEqual(red.map((one) => id(one.title)));
    expect(summary.backendIds).toEqual([id('outage')]);
  });

  test('reports the event the regular suite handed over, not the relaying dispatch', () => {
    const summary = buildSummary(
      { suites, stats: { expected: 2, unexpected: 1, flaky: 0, skipped: 0, duration: 24_000 } },
      [],
      { GITHUB_EVENT_NAME: 'workflow_dispatch', E2E_EVENT: 'schedule' }
    );

    expect(summary.trigger).toBe('Scheduled');
  });
});

describe('isBackend', () => {
  const base = { title: 't', file: 'f', line: 1, project: 'p', section: 's' };

  test('trusts what the page recorded about a service', () => {
    expect(
      isBackend({ ...base, error: 'Error: timed out', cause: 'entitycore answered 503 GET /x' })
    ).toBe(true);
  });

  test('keeps a click the app ignored with the app', () => {
    expect(isBackend({ ...base, error: 'The click never took: the page did not answer it.' })).toBe(
      false
    );
  });

  test('keeps a failed task with the app, whatever its log says', () => {
    const cause = 'The task failed: Simulation crashed: neurodamus exited with signal 9';
    expect(isBackend({ ...base, error: 'Error: timed out', cause })).toBe(false);
  });

  test('knows a network error from the test error alone', () => {
    expect(isBackend({ ...base, error: 'page.goto: net::ERR_CONNECTION_RESET' })).toBe(true);
  });
});

describe('creditNotice', () => {
  test('says nothing when the run was paid for and passed', () => {
    expect(creditNotice({ required: 2000, assigned: 2000, remaining: 1500 }, 0)).toBeNull();
  });

  test('repeats the problem the setup recorded', () => {
    const notice = creditNotice({ required: 2000, problem: 'The lab holds 12 credits.' }, 3);
    expect(notice).toBe('The lab holds 12 credits.');
  });

  test('explains failures that follow an empty project', () => {
    const notice = creditNotice({ required: 2000, assigned: 2000, remaining: 0 }, 4);
    expect(notice).toContain('ran out of credits');
    expect(notice).toContain('E2E_PROJECT_CREDITS');
  });

  test('stays quiet about an empty project when nothing failed', () => {
    expect(creditNotice({ required: 2000, assigned: 2000, remaining: 0 }, 0)).toBeNull();
  });

  test('reports a project that outlived its run', () => {
    const notice = creditNotice(
      { required: 2000, assigned: 2000, remaining: 900, removed: 'failed', projectId: 'p-1' },
      0
    );
    expect(notice).toContain('p-1');
    expect(notice).toContain('could not be deleted');
  });
});

const empty = (): Summary => ({
  ...buildSummary({} as never, [], { E2E_ENVIRONMENT: 'staging' } as never),
  noResults: true,
});

describe('a run that wrote no report', () => {
  test('does not read as a pass', () => {
    const markdown = renderMarkdown(empty());
    expect(markdown).toContain('⚠️');
    expect(markdown).not.toContain('✅');
  });

  test('still reads as a pass when a real run reported no failures', () => {
    const summary = { ...empty(), noResults: false };
    expect(renderMarkdown(summary)).toContain('✅');
  });
});

test('the notice names the variable this suite reads', () => {
  const notice = creditNotice(
    { required: 500, assigned: 500, remaining: 0, variable: 'E2E_SLOW_PROJECT_CREDITS' },
    3
  );

  expect(notice).toContain('E2E_SLOW_PROJECT_CREDITS');
});

/** Encodes page problems of a failed attempt as base64, like Playwright's JSON reporter. */
const evidence = (lines: string[]) => [
  { name: 'page-problems.txt', body: Buffer.from(lines.join('\n')).toString('base64') },
];

describe('the likely cause', () => {
  test("reads it from the failed attempt's page problems, and prints it first", () => {
    const [failure] = collectFailures([
      {
        title: 'browse.spec.ts',
        file: 'scenarios/data/synthesized-cell-morphology/browse/browse.spec.ts',
        specs: [
          {
            title: 'See the results',
            file: 'scenarios/data/synthesized-cell-morphology/browse/browse.spec.ts',
            tests: [
              {
                status: 'unexpected',
                results: [
                  {
                    status: 'failed',
                    error: { message: 'Error: expect(locator).toBeVisible() failed' },
                    attachments: evidence([
                      'uncaught: Minified React error #419',
                      'GET https://x/api/entitycore/brain-atlas → net::ERR_FAILED',
                    ]),
                  },
                ],
              },
            ],
          },
        ],
      },
    ]);

    expect(failure?.cause).toBe('entitycore did not answer GET /brain-atlas (net::ERR_FAILED)');

    const markdown = renderMarkdown({
      ...buildSummary({ suites: [] }, [], {}),
      failures: [failure!],
      totalFailures: 1,
    });
    expect(markdown).toContain(
      '  > **Likely cause:** entitycore did not answer GET /brain-atlas (net::ERR_FAILED)\n  > Error: expect(locator).toBeVisible() failed'
    );
  });

  test('leaves it out when the page recorded nothing telling', () => {
    const [failure] = collectFailures([
      {
        title: 'home.spec.ts',
        file: 'scenarios/site/home/home.spec.ts',
        specs: [
          {
            title: 'boom',
            file: 'scenarios/site/home/home.spec.ts',
            tests: [{ status: 'unexpected', results: [{ status: 'failed', attachments: [] }] }],
          },
        ],
      },
    ]);

    expect(failure).not.toHaveProperty('cause');
  });
});

describe('a campaign that took long', () => {
  const file = 'scenarios/workflows/a/a.spec.ts';
  const slow = { type: 'slow run', description: 'took 50 min' };
  const spec = (
    title: string,
    status: string,
    annotations: { type: string }[],
    error?: string
  ) => ({
    title,
    file,
    tests: [
      {
        status,
        annotations,
        results: [
          status === 'expected'
            ? { status: 'passed', duration: 1 }
            : { status: 'failed', duration: 1, error: { message: error } },
        ],
      },
    ],
  });
  const campaigns = [
    {
      title: file,
      file,
      suites: [
        {
          title: 'A',
          specs: [
            spec('late', 'expected', [slow, slow]),
            spec('on time', 'expected', [{ type: 'filter not checked' }]),
            spec('late, then its outputs were wrong', 'unexpected', [slow], 'Error: boom'),
            spec(
              'stuck',
              'unexpected',
              [],
              'Error: Not finished: the campaign is still "Running" after 280 min of running, 290 min since launch.'
            ),
          ],
        },
      ],
    },
  ];

  test('is listed once when it passed, and never when it failed', () => {
    expect(collectSlowRuns(campaigns)).toEqual([
      { title: `${file} › A › late`, file, note: 'took 50 min' },
    ]);
  });

  test('shows in the summary as passed, but slow', () => {
    const markdown = renderMarkdown(buildSummary({ suites: campaigns }, [], {}));
    expect(markdown).toContain('### Passed, but slow (1)');
    expect(markdown).toContain('› late** — took 50 min');
    expect(renderMarkdown(buildSummary({}, [], {}))).not.toContain('but slow');
  });

  test('and never ended is the backend, not the app', () => {
    const summary = buildSummary({ suites: campaigns }, [], {});
    expect(summary.backendIds).toEqual([` › ${file} › ${file} › A › stuck`]);
    expect(summary.failedIds).toHaveLength(1);
  });
});
