import { afterAll, beforeAll, describe, expect, test } from 'bun:test';

import { type Browser, chromium, type Page } from '@playwright/test';

import {
  BUNDLE_CHANGED,
  CAMPAIGN_REOPENED,
  causeOf,
  stillWaitingOn,
  taskError,
  watchPage,
} from './page-problems';

const ENTITYCORE = 'https://staging.cell-a.openbraininstitute.org/api/entitycore';
const APP = 'https://main.preview.openbraininstitute.org/app/virtual-lab/lab/project';

describe('causeOf', () => {
  test('names the service the page could not reach, from the 13 Oct listing failure', () => {
    const cause = causeOf([
      'uncaught: Minified React error #419; visit https://react.dev/errors/419',
      `console: Access to fetch at '${ENTITYCORE}/brain-region-hierarchy' from origin 'https://main.preview.openbraininstitute.org' has been blocked by CORS policy`,
      `GET ${ENTITYCORE}/brain-region-hierarchy → net::ERR_FAILED`,
      `GET ${ENTITYCORE}/brain-atlas → net::ERR_FAILED`,
    ]);

    expect(cause).toStartWith(
      'entitycore did not answer GET /brain-region-hierarchy (net::ERR_FAILED; the browser blocked it (CORS)'
    );
  });

  test('names a deploy under the page before the slow calls, from the 16 Oct campaigns', () => {
    const cause = causeOf([
      'slow: POST https://x/api/small-scale-simulator/circuit/simulation/run-batch took 27.5 s',
      'console: Failed to load resource: the server responded with a status of 404 ()',
      'console: ChunkLoadError: Failed to load chunk /_next/static/chunks/0qv201tqcb7rf.js',
      BUNDLE_CHANGED,
    ]);

    expect(cause).toStartWith('The app was redeployed during the test');
  });

  test('names what failed after a campaign was reopened, not the deploy before it', () => {
    const cause = causeOf([
      'console: ChunkLoadError: Failed to load chunk /_next/static/chunks/0qv201tqcb7rf.js',
      BUNDLE_CHANGED,
      CAMPAIGN_REOPENED,
      'POST https://x/api/obi-one/declared/task/estimate → 500 {"detail":"boom"}',
    ]);

    expect(cause).toBe('obi-one answered 500 to POST /declared/task/estimate: {"detail":"boom"}');
  });

  test('still names the deploy when the reopen came before it', () => {
    const cause = causeOf([
      CAMPAIGN_REOPENED,
      BUNDLE_CHANGED,
      'POST https://x/api/obi-one/declared/task/estimate → 500 {"detail":"boom"}',
    ]);

    expect(cause).toStartWith('The app was redeployed during the test');
  });

  test("puts a task's own error first", () => {
    const cause = causeOf([
      'slow: GET https://x/api/entitycore/cell-morphology took 31.0 s',
      'task error: Task execution failed: 5 validation errors for EModelOptimizationScanConfig',
    ]);

    expect(cause).toBe(
      'The task failed: Task execution failed: 5 validation errors for EModelOptimizationScanConfig'
    );
  });

  test('prefers a 5xx to a slow call, and keeps its reason', () => {
    const cause = causeOf([
      'slow: GET https://x/api/entitycore/cell-morphology took 31.0 s',
      'POST https://x/api/obi-one/declared/task/estimate → 500 {"detail":"boom"}',
    ]);

    expect(cause).toBe('obi-one answered 500 to POST /declared/task/estimate: {"detail":"boom"}');
  });

  test('names a call still unanswered when the test failed, ahead of a slow one', () => {
    const cause = causeOf([
      'slow: GET https://x/api/entitycore/cell-morphology took 31.0 s',
      `waiting: GET ${ENTITYCORE}/brain-atlas/abc/regions?page=1 for 42 s`,
    ]);

    expect(cause).toBe(
      'entitycore had not answered GET /brain-atlas/abc/regions after 42 s when the test failed'
    );
  });

  test('reports a slow call when nothing failed outright', () => {
    expect(causeOf(['slow: GET https://x/api/entitycore/cell-morphology took 31.0 s'])).toBe(
      'entitycore took 31.0 s to answer GET /cell-morphology'
    );
  });

  test('names nothing for what a healthy run has too', () => {
    expect(
      causeOf([
        'uncaught: Minified React error #419',
        `GET ${APP}/help?_rsc=abc → net::ERR_ABORTED`,
        'GET https://x/api/entitycore/cell-morphology/abc → 404 {"detail":"not found"}',
        'console: Failed to load resource: net::ERR_FAILED',
      ])
    ).toBeUndefined();
  });
});

describe('taskError', () => {
  test('reads the error a task logged, with the lines that say which', () => {
    const stream = [
      '{"message_type":"log","level":"INFO","message":"Task is now running"}',
      '{"message_type":"log","level":"ERROR","message":"Task execution failed: 5 validation errors\\ninitialize.target_efeatures\\n  Field required\\n    For further information visit https://errors.pydantic.dev"}',
      '{"message_type":"status","status":"error"}',
    ].join('\n');

    expect(taskError(stream)).toBe(
      'Task execution failed: 5 validation errors · initialize.target_efeatures · Field required'
    );
  });

  test('reads it from a task record too, and finds nothing in a healthy one', () => {
    const failed = { status: 'error', logs: [{ level: 'ERROR', message: 'Out of memory' }] };
    expect(taskError(JSON.stringify(failed))).toBe('Out of memory');
    expect(taskError(JSON.stringify({ status: 'done', logs: [] }))).toBeUndefined();
  });

  test('leads with the exception, not the httpx access log the executor pastes first', () => {
    const message = [
      'Task execution failed: User code failed with exit code 1. stderr: INFO:httpx2:HTTP Request: POST https://example/access-token "HTTP/1.1 200 OK"',
      'INFO:httpx2:HTTP Request: PATCH https://example/task-activity/abc "HTTP/1.1 200 OK"',
      'Traceback (most recent call last):',
      '  File "main.py", line 1, in <module>',
      '    raise OBIONEError(msg)',
      "obi_one.core.exception.OBIONEError: The EM materialization engine is temporarily unavailable after retries; please try again later (underlying error: 500 Server Error: 'ipc_compress').",
    ].join('\n');

    expect(taskError(JSON.stringify({ level: 'ERROR', message }))).toStartWith(
      'obi_one.core.exception.OBIONEError: The EM materialization engine is temporarily unavailable after retries'
    );
  });
});

describe('stillWaitingOn', () => {
  const ORIGIN = 'https://e2e.test';
  let browser: Browser;
  let page: Page;

  beforeAll(async () => {
    browser = await chromium.launch();
    page = await browser.newPage();
    watchPage(page);
    // The page makes three requests: one is answered, one never is, and one is a stream, which
    // stays open by design.
    await page.route(`${ORIGIN}/**`, (route) => {
      const url = route.request().url();
      if (url.endsWith('/app')) {
        return route.fulfill({
          contentType: 'text/html',
          body: `<script>
            fetch('/api/entitycore/fast');
            fetch('/api/entitycore/slow');
            fetch('/api/obi-one/declared/task/1/stream');
          </script>`,
        });
      }
      if (url.endsWith('/fast')) return route.fulfill({ body: '{}' });
      // Leave the other requests unanswered.
      return undefined;
    });
    const asked = Promise.all([
      page.waitForRequest(/\/slow$/),
      page.waitForRequest(/\/stream$/),
      // Wait for `requestfinished`: a call counts as open until its body has arrived.
      page.waitForEvent('requestfinished', (request) => request.url().endsWith('/fast')),
    ]);
    await page.goto(`${ORIGIN}/app`);
    await asked;
  });

  afterAll(async () => {
    await browser?.close();
  });

  test('names nothing while every open call is younger than a slow one', () => {
    expect(stillWaitingOn(page)).toEqual([]);
  });

  test('names the call left unanswered, not the answered one or the stream', () => {
    const later = Date.now() + 16_000;

    expect(stillWaitingOn(page, later)).toEqual([
      expect.stringMatching(/^GET https:\/\/e2e\.test\/api\/entitycore\/slow for 1[67] s$/),
    ]);
  });
});
