/**
 * What the page complained about while a test ran.
 *
 * CI keeps no traces, so a call the app swallows — a 403 that refuses a launch,
 * a 500 that refuses to generate — reaches the report only as an element that
 * never moved, and every one of those reads as a flaky locator. A nightly lost
 * a whole scenario to "the results tab never enabled" that was obi-one
 * answering `exceeds the maximum allowed: 100`. Recording the calls as they
 * happen costs nothing and gives a failure its own evidence.
 *
 * The terminal prints only the first lines of an attachment. The whole list is
 * in the HTML report.
 */

import type { Page, Request, TestInfo } from '@playwright/test';

/** Enough to name a cause. More than this is a wall nobody reads. */
const MAX_PROBLEMS = 25;

/** How much of a refusal's body is worth keeping. */
const REASON_LENGTH = 300;

/** What the app logs on every page, whether or not anything is wrong. */
const KNOWN_NOISE = /antd: compatible/;

/**
 * A deploy mid-run leaves the open page asking for chunks that are no longer
 * served, and every locator on it then times out. One reload fetches the HTML
 * the new bundle names.
 */
const STALE_BUNDLE = /ChunkLoadError|Loading (?:CSS )?chunk \S+ failed/;

/** The line that says the page was reloaded onto a new deploy. */
export const BUNDLE_CHANGED = 'the bundle changed under the page; reloading once';

/**
 * The line that says a campaign test picked its run back up after a reload
 * (see `keepCampaign`). Past it, the deploy no longer explains a failure.
 */
export const CAMPAIGN_REOPENED = 'the campaign was reopened after the reload';

/** Bundles, fonts and images say nothing about why a test failed. */
const NOT_WORTH_REPORTING = /\/(?:_next|__nextjs)\/|\.(?:png|jpe?g|svg|woff2?|css|js)(?:\?|$)/;

/** A backend call. Anything else the page fetches is the app itself. */
const BACKEND = /\/api\//;

/**
 * A backend call this slow is the likely reason a step ran out of clock: a
 * listing whose count never changed, a results tab that never enabled.
 */
const SLOW_MS = 15_000;

/**
 * The start of the error a failed test gets when the page was still waiting
 * on the backend: the step's clock ran out on a slow service, not on the app.
 * The config retries such a failure (see `retries` in playwright.config.ts).
 */
export const STILL_WAITING = 'the page was still waiting on the backend';

/** A response that streams on purpose is open for as long as the page lives. */
const STREAM = /\/stream(?:\?|$)/;

/** A campaign task's record or log stream, which says why a run ended in "error". */
const TASK_LOG = /\/declared\/task\/[^/?]+(?:\/stream)?(?:\?|$)/;

/** The attachment the report reads the evidence back from. */
export const PAGE_PROBLEMS = 'page-problems.txt';

type Problem = { line: string };

const watched = new WeakMap<Page, Problem[]>();

/** The backend calls each page sent and has not had answered yet, with when they left. */
const pending = new WeakMap<Page, Map<Request, number>>();

/** Everything this page has complained about so far, oldest first. */
export function pageProblems(page: Page): string[] {
  return (watched.get(page) ?? []).map((problem) => problem.line);
}

/**
 * Adds a line the test itself knows and the page cannot tell. Past the cap and
 * never folded into an earlier copy: it can change the verdict on a line
 * already in, and a second reopen after a second reload is news.
 */
export function notePageProblem(page: Page, line: string): void {
  watched.get(page)?.push({ line });
}

/** Starts recording. One call per page, before the test uses it. */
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

    // A task answers 200 while reporting that it failed; its log says why.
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

    // The reason is in the body, and it arrives after the line is already down.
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

  // Once: a second failure against fresh HTML is not a stale bundle.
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

  // A crashed tab makes every later step fail for a reason of its own.
  page.on('crash', () => add('the browser tab crashed'));

  // The browser's own account is often the clearest one: a 500 that loses its
  // CORS header reaches the app as nothing but "Failed to fetch".
  page.on('console', (message) => {
    if (message.type() !== 'error') return;

    const text = message.text().replaceAll(/\s+/g, ' ').trim();
    if (text === '' || KNOWN_NOISE.test(text)) return;

    add(`console: ${text.slice(0, REASON_LENGTH)}`);
    reloadOnce(text);
  });
}

/**
 * The backend calls this page has waited on for `SLOW_MS` or more and still
 * has no answer to, as `GET <url> for 42 s`: why a step's clock ran out that
 * no locator can show, since the element it waited for was simply not drawn.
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
 * Puts what the page complained about into the report, when the test failed.
 *
 * When the page was still waiting on the backend, it then fails the test once
 * more, naming those calls: the report leads with the slow service rather than
 * the locator that timed out, and the config can tell this failure from one
 * the app caused. Call it before the page's routes are released, which drops
 * the calls they still hold.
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

/** The first error a task logged, from its stream (a JSON object a line) or its record. */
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
      // Not JSON on its own: a partial line, or the whole of a stream.
    }
  }

  const failed = entries.find(
    (entry) => entry.level === 'ERROR' && typeof entry.message === 'string'
  );
  const message = failed?.message as string | undefined;
  if (message === undefined) return undefined;

  // The first line only says how many things failed; the next ones say which.
  // An executor also pastes the whole stderr in front, and that starts with
  // httpx's access log, which is how a real exception used to be sliced off.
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

/** `entitycore` for `https://…/api/entitycore/brain-atlas?page=1`, and the rest. */
function describeCall(url: string): { service: string; path: string } {
  const [service = '', ...rest] = (new URL(url).pathname.split('/api/')[1] ?? '').split('/');
  return { service: service || 'the app', path: `/${rest.join('/')}` };
}

const CALL = /^(GET|POST|PUT|PATCH|DELETE) (\S+) → (.*)$/;

/**
 * The one line most likely to explain a failure, in plain words, or nothing.
 *
 * The test's own error says what it waited for; this says what the backend did
 * meanwhile. Ranked by how surely each kind explains a failure: a deploy
 * under the open page, a task's own error, a 5xx, a crashed tab, a call that
 * got no answer, a refusal, a slow call. A deploy the test recovered from (a
 * campaign reopened after it) is no cause, so the next one down is named.
 * Left out on purpose: navigations the page cancelled (`ERR_ABORTED`),
 * 404s and uncaught errors, which a healthy run has too, so naming them would
 * mislead the way a bare locator timeout does.
 */
export function causeOf(lines: readonly string[]): string | undefined {
  const blockedByCors = lines.some((line) => line.includes('blocked by CORS policy'));
  // The deploy line is written once (see `reloadOnce`), so its first index is its only one.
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
