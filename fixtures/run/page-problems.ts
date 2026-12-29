/**
 * Records what went wrong on a page while a test ran: failed or slow calls, and errors.
 *
 * CI keeps no full traces, and the app hides many backend errors. A refused launch then looks like
 * an element that never appeared. These records show the real cause in the report.
 *
 * The terminal prints only the first lines of the attachment. The HTML report has the full list.
 */

import type { Page, Request, TestInfo } from '@playwright/test';

/** Maximum number of problems recorded per page. */
const MAX_PROBLEMS = 25;

/** Maximum length of an error text, in characters. */
const REASON_LENGTH = 300;

/** Console errors that the app logs on every page, even a healthy one. */
const KNOWN_NOISE = /antd: compatible/;

/**
 * Errors that show a new deploy removed the JavaScript files (chunks) of the open page.
 *
 * Every locator on that page then times out. One reload loads the new version.
 */
const STALE_BUNDLE = /ChunkLoadError|Loading (?:CSS )?chunk \S+ failed/;

/** The line recorded when the page is reloaded after a new deploy. */
export const BUNDLE_CHANGED = 'the bundle changed under the page; reloading once';

/**
 * The line recorded when a campaign test reopened its campaign after that reload (`keepCampaign`).
 *
 * After this line, the deploy no longer explains a failure.
 */
export const CAMPAIGN_REOPENED = 'the campaign was reopened after the reload';

/** Static files, whose failures do not explain a failed test. */
const NOT_WORTH_REPORTING = /\/(?:_next|__nextjs)\/|\.(?:png|jpe?g|svg|woff2?|css|js)(?:\?|$)/;

/** Matches a backend call. All other requests go to the app itself. */
const BACKEND = /\/api\//;

/**
 * Duration from which a backend call counts as slow, in milliseconds.
 *
 * A call this slow is a likely reason for a step that timed out.
 */
const SLOW_MS = 15_000;

/**
 * Start of the error added to a failed test when the page was still waiting on the backend.
 *
 * It marks a slow service, not an app failure. `playwright.config.ts` gives such a failure one more
 * retry.
 */
export const STILL_WAITING = 'the page was still waiting on the backend';

/** Matches a streaming response, which stays open for as long as the page uses it. */
const STREAM = /\/stream(?:\?|$)/;

/** Matches a campaign task's record or log stream, which says why a run ended in "error". */
const TASK_LOG = /\/declared\/task\/[^/?]+(?:\/stream)?(?:\?|$)/;

/** Name of the attachment that holds the recorded problems. The report scripts read it. */
export const PAGE_PROBLEMS = 'page-problems.txt';

type Problem = { line: string };

const watched = new WeakMap<Page, Problem[]>();

/** The backend calls of each page that have no complete response yet, with their start times. */
const pending = new WeakMap<Page, Map<Request, number>>();

/** Returns the problems recorded for this page, oldest first. */
export function pageProblems(page: Page): string[] {
  return (watched.get(page) ?? []).map((problem) => problem.line);
}

/**
 * Records a line that only the test knows, such as a reopened campaign.
 *
 * It ignores the maximum number of problems and keeps duplicates, because the line can change how
 * {@link causeOf} reads the earlier ones.
 */
export function notePageProblem(page: Page, line: string): void {
  watched.get(page)?.push({ line });
}

/**
 * Starts recording the problems of a page. Call it once per page, before the test uses the page.
 *
 * It also reloads the page once when a new deploy has removed its JavaScript files.
 */
export function watchPage(page: Page): void {
  const problems: Problem[] = [];
  watched.set(page, problems);

  const seen = new Set<string>();

  const open = new Map<Request, number>();
  pending.set(page, open);
  page.on('request', (request) => {
    const url = request.url();
    if (BACKEND.test(url) && !STREAM.test(url) && request.resourceType() !== 'eventsource') {
      open.set(request, Date.now());
    }
  });

  const add = (line: string): Problem | null => {
    if (problems.length >= MAX_PROBLEMS || seen.has(line)) return null;
    seen.add(line);
    const problem = { line };
    problems.push(problem);
    return problem;
  };

  page.on('response', (response) => {
    const status = response.status();

    // A failed task still answers 200. Its log holds the error.
    if (status < 400 && TASK_LOG.test(response.url())) {
      void response
        .text()
        .catch(() => '')
        .then((body) => {
          const error = taskError(body);
          if (error) add(`task error: ${error}`);
          return body;
        });
      return;
    }

    if (status < 400 || NOT_WORTH_REPORTING.test(response.url())) return;

    const problem = add(`${response.request().method()} ${response.url()} → ${status}`);
    if (!problem) return;

    // The body holds the reason. It arrives after the line is recorded, so add it then.
    void response
      .text()
      .catch(() => '')
      .then((body) => {
        problem.line += ` ${body.replaceAll(/\s+/g, ' ').trim().slice(0, REASON_LENGTH)}`;
        return body;
      });
  });

  page.on('requestfinished', (request) => {
    open.delete(request);
    if (!BACKEND.test(request.url())) return;
    const took = request.timing().responseEnd;
    if (took >= SLOW_MS) {
      add(`slow: ${request.method()} ${request.url()} took ${(took / 1000).toFixed(1)} s`);
    }
  });

  page.on('requestfailed', (request) => {
    open.delete(request);
    if (NOT_WORTH_REPORTING.test(request.url())) return;
    add(`${request.method()} ${request.url()} → ${request.failure()?.errorText ?? 'failed'}`);
  });

  // Reload only once: if fresh HTML fails too, the cause is not an old bundle.
  let reloaded = false;
  const reloadOnce = (text: string): void => {
    if (reloaded || !STALE_BUNDLE.test(text) || page.isClosed()) return;
    reloaded = true;
    add(BUNDLE_CHANGED);
    void page.reload().catch(() => {});
  };

  page.on('pageerror', (error) => {
    add(`uncaught: ${error.message}`);
    reloadOnce(error.message);
  });

  // After a crash, every later step fails with an unrelated error.
  page.on('crash', () => add('the browser tab crashed'));

  // The browser console is often the clearest source: when a 500 has no CORS header, the app sees
  // only "Failed to fetch".
  page.on('console', (message) => {
    if (message.type() !== 'error') return;

    const text = message.text().replaceAll(/\s+/g, ' ').trim();
    if (text === '' || KNOWN_NOISE.test(text)) return;

    add(`console: ${text.slice(0, REASON_LENGTH)}`);
    reloadOnce(text);
  });
}

/**
 * Lists the backend calls that have been open for `SLOW_MS` or more, as `GET <url> for 42 s`.
 *
 * They explain a step that timed out because the page was still waiting for its data.
 */
export function stillWaitingOn(page: Page, now = Date.now()): string[] {
  return [...(pending.get(page) ?? [])]
    .filter(([, since]) => now - since >= SLOW_MS)
    .map(
      ([request, since]) =>
        `${request.method()} ${request.url()} for ${Math.round((now - since) / 1000)} s`
    );
}

/**
 * Attaches the recorded problems to the report when the test failed.
 *
 * If the page was still waiting on the backend, it also throws a {@link STILL_WAITING} error that
 * names the open calls. The report then shows the slow service, and the config retries the test.
 *
 * Call it before the page's routes are released, because the release drops the open calls.
 */
export async function attachPageProblems(page: Page, testInfo: TestInfo): Promise<void> {
  if (testInfo.status === testInfo.expectedStatus) return;

  const waiting = stillWaitingOn(page);
  for (const call of waiting) notePageProblem(page, `waiting: ${call}`);

  const lines = pageProblems(page);
  if (lines.length > 0) {
    await testInfo.attach(PAGE_PROBLEMS, {
      body: lines.join('\n'),
      contentType: 'text/plain',
    });
  }

  if (waiting.length > 0) throw new Error(`${STILL_WAITING}:\n${waiting.join('\n')}`);
}

/**
 * Finds the first error a task logged.
 *
 * @param body - The task's log stream (one JSON object per line) or its JSON record.
 * @returns The error on one line, with the exception first, or `undefined` when there is none.
 */
export function taskError(body: string): string | undefined {
  const entries: Record<string, unknown>[] = [];
  const collect = (value: unknown): void => {
    if (Array.isArray(value)) {
      for (const item of value) collect(item);
    } else if (value !== null && typeof value === 'object') {
      entries.push(value as Record<string, unknown>);
      for (const item of Object.values(value)) collect(item);
    }
  };

  for (const chunk of [body, ...body.split('\n')]) {
    try {
      collect(JSON.parse(chunk.replace(/^data:\s*/, '')));
    } catch {
      // Not valid JSON by itself: a partial line, or a whole stream.
    }
  }

  const failed = entries.find(
    (entry) => entry.level === 'ERROR' && typeof entry.message === 'string'
  );
  const message = failed?.message as string | undefined;
  if (message === undefined) return undefined;

  // Keep the lines after the first: the first often gives only the number of errors. Drop httpx's
  // access log, which an executor puts before the exception, and move the exception to the front so
  // the length limit does not cut it off.
  const lines = message
    .split('\n')
    .map((line) => line.trim())
    .filter(
      (line) =>
        line !== '' && !line.startsWith('For further information') && !line.startsWith('INFO:httpx')
    );
  const exception = lines.find((line) => /(?:Error|Exception): /.test(line));
  const ordered =
    exception === undefined ? lines : [exception, ...lines.filter((line) => line !== exception)];
  return ordered.join(' · ').slice(0, REASON_LENGTH);
}

/**
 * Splits a backend URL into service and path: `…/api/entitycore/brain-atlas?page=1` gives
 * `entitycore` and `/brain-atlas`.
 */
function describeCall(url: string): { service: string; path: string } {
  const [service = '', ...rest] = (new URL(url).pathname.split('/api/')[1] ?? '').split('/');
  return { service: service || 'the app', path: `/${rest.join('/')}` };
}

/** Matches a recorded call: `<method> <url> → <status or error>`. */
const CALL = /^(GET|POST|PUT|PATCH|DELETE) (\S+) → (.*)$/;

/**
 * Returns the recorded problem that most likely explains a failure, in plain words.
 *
 * Ranked from most to least certain: a deploy or a task's own error, a 5xx, a crashed tab, a call
 * without a response, another error status, a slow call. A deploy is ignored when the test reopened
 * its campaign after it. Cancelled requests (`ERR_ABORTED`), 404s and uncaught errors are ignored,
 * because healthy runs also have them.
 *
 * @returns The cause, or `undefined` when no line explains the failure.
 */
export function causeOf(lines: readonly string[]): string | undefined {
  const blockedByCors = lines.some((line) => line.includes('blocked by CORS policy'));
  // The deploy line is recorded only once (see `reloadOnce`), so its first index is its only one.
  const recovered = lines.lastIndexOf(CAMPAIGN_REOPENED) > lines.indexOf(BUNDLE_CHANGED);
  const ranked: { rank: number; text: string }[] = [];

  for (const line of lines) {
    if (line === BUNDLE_CHANGED) {
      if (recovered) continue;
      ranked.push({
        rank: 0,
        text: 'The app was redeployed during the test: the page asked for a bundle chunk that is no longer served, and was reloaded.',
      });
      continue;
    }
    if (line.startsWith('task error: ')) {
      ranked.push({ rank: 0, text: `The task failed: ${line.slice('task error: '.length)}` });
      continue;
    }
    if (line === 'the browser tab crashed') {
      ranked.push({ rank: 2, text: 'The browser tab crashed.' });
      continue;
    }

    const waiting = line.match(/^waiting: (\S+) (\S+) for (.+)$/);
    if (waiting) {
      const [, method = '', url = '', open = ''] = waiting;
      const { service, path } = describeCall(url);
      ranked.push({
        rank: 3,
        text: `${service} had not answered ${method} ${path} after ${open} when the test failed`,
      });
      continue;
    }

    const slow = line.match(/^slow: (\S+) (\S+) took (.+)$/);
    if (slow) {
      const [, method = '', url = '', took = ''] = slow;
      const { service, path } = describeCall(url);
      ranked.push({ rank: 5, text: `${service} took ${took} to answer ${method} ${path}` });
      continue;
    }

    const call = line.match(CALL);
    if (!call) continue;
    const [, method = '', url = '', outcome = ''] = call;
    if (!BACKEND.test(url)) continue;
    const { service, path } = describeCall(url);
    const status = outcome.match(/^(\d{3})\s*(.*)$/);

    if (status) {
      const code = Number(status[1]);
      if (code === 404) continue;
      const reason = status[2] ? `: ${status[2]}` : '';
      ranked.push({
        rank: code >= 500 ? 1 : 4,
        text: `${service} answered ${code} to ${method} ${path}${reason}`,
      });
    } else if (!outcome.includes('ERR_ABORTED')) {
      const cors = blockedByCors
        ? '; the browser blocked it (CORS), which is how a service that is down or failing looks from the page'
        : '';
      ranked.push({
        rank: 3,
        text: `${service} did not answer ${method} ${path} (${outcome}${cors})`,
      });
    }
  }

  return ranked.toSorted((left, right) => left.rank - right.rank)[0]?.text;
}
