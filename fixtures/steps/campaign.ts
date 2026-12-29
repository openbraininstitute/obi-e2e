/** Fills a scan config from its seed, generates the campaign, launches it and follows it. */

import { describe } from '@api/errors';
import { request as send } from '@api/http';
import { scanConfigEditor, scanConfigResults } from '@locators/scan-config';
import { lowCredits } from '@locators/workflows';
import {
  expect,
  type Locator,
  type Page,
  type Request,
  type Response,
  test,
  type TestInfo,
} from '@playwright/test';
import { Result } from 'better-result';

import { checkCompletedOutput, checkGeneratedFiles, LOG_FILE } from '../checks/campaign-output';
import { clickUntil, NO_NAVIGATION } from '../interactions';
import { saveSession } from '../run/auth';
import { isCI, RUN_STARTED_AT } from '../run/env';
import { log } from '../run/logger';
import { CAMPAIGN_REOPENED, notePageProblem, pageProblems } from '../run/page-problems';
import { NOT_FINISHED, SLOW_RUN } from '../run/verdicts';
import type { ScanConfigCase, ScanConfigCompleted, ScanConfigFixture } from '../scan-config';
import { scanConfigWords } from '../scan-config/activities';
import { ScanConfigDriver } from '../scan-config/driver';
import { CREDITS, SLOW } from '../tags';

/**
 * Expected length of an ordinary run, in minutes.
 *
 * This is not a limit: a longer run that ends well passes and is reported as slow
 * (see {@link waitForCampaign}). Even a small microcircuit can take over five minutes. The queue
 * is extra: see {@link QUEUE_MINUTES}.
 */
const RUN_MINUTES = 15;

/**
 * Extra minutes any run may wait in the queue ("pending") before it counts as slow.
 *
 * With no free slot, the launch system starts a machine: 38 to 128 s, plus about 20 s to pull the
 * image. Ten minutes covers that several times. Queue and run share one clock.
 */
const QUEUE_MINUTES = 10;

/** Expected length of a run marked `slow`, in minutes, when its seed gives none. */
const SLOW_MINUTES = 240;

/**
 * When this run of the suite stops following campaigns: five hours after it started.
 *
 * GitHub ends a hosted job at six hours, and a job it ends writes no report. The last hour is for
 * the tests still queued behind a stuck campaign; the regular suite takes about one hour. The
 * clock belongs to the whole run because a test can start late. Outside CI no job ends and a UI
 * session can stay open all day, so there it counts from the start of the worker.
 */
const RUN_STOPS_AT = (isCI ? Date.parse(RUN_STARTED_AT) : Date.now()) + 5 * 60 * 60_000;

/**
 * Maximum time the page may show no status before the wait ends, in milliseconds.
 *
 * A slow campaign still shows "Running". A crashed or frozen tab shows nothing and would hold the
 * test for hours. Keep this longer than the time `keepCampaign` has to reopen a campaign
 * ({@link CALL_TIMEOUT}).
 */
const OUT_OF_SIGHT = 5 * 60_000;

/**
 * How often a followed campaign renews the saved sign-in, in milliseconds.
 *
 * Every test and the teardown start from the saved sign-in file. A session idle for four hours
 * returns no token (see `fixtures/run/token.ts`), and a campaign can last longer. The value is
 * half the lifetime of an access token.
 */
const SESSION_RENEWAL = 30 * 60_000;

/**
 * Timeout of a campaign test, in milliseconds: the form, the launch and the outputs.
 *
 * It excludes the time the campaign runs, which {@link waitForCampaign} adds back. A test needs
 * one to four minutes; the rest allows for a slow server.
 */
export const CAMPAIGN_TIMEOUT = 30 * 60_000;

/** Id of the tab that holds the form. It is the same for every activity. */
const CONFIGURATION_TAB = 'configuration';

/** How often the status is read while a campaign runs, in milliseconds. */
const POLL_INTERVAL = 15_000;

/**
 * Maximum time for the request behind a button, in milliseconds.
 *
 * Generating a grid is server work: it took 39 s for a brain-region circuit on staging. It needs
 * more time than an ordinary editor assertion.
 */
const CALL_TIMEOUT = 120_000;

/** Final statuses of a coordinate. The badge shows entitycore's activity status unchanged. */
const SETTLED = /^(done|error|cancelled)$/i;

/** Statuses of a coordinate that has not started. */
const QUEUED = /^(created|pending)$/i;

/** URL of the POST that generates the campaign. Each activity has its own grid endpoint. */
const GENERATES_THE_CAMPAIGN = /scan-config-generate-grid/;

/**
 * URL of the POST that Generate sends first, to count the coordinates of the grid.
 *
 * The service refuses more than a hundred. The app sends the campaign only after this answer.
 */
const COUNTS_THE_GRID = /grid-scan-coordinate-count/;

/** The headers the app itself sets on a call. The browser or the runner's fetch adds the others. */
const APP_HEADERS = new Set([
  'authorization',
  'accept',
  'content-type',
  'virtual-lab-id',
  'project-id',
]);

/**
 * URL of the POST behind the Launch button.
 *
 * The workflow decides the service: obi-one launches a declared task, and the small-scale
 * simulator runs a batch.
 */
const LAUNCHES_THE_CAMPAIGN = /\/declared\/task\/launch|\/circuit\/simulation\/run-batch/;

/** Whether the test follows this case until its runs end. */
function isFollowed(configuration: ScanConfigCase): boolean {
  return (configuration.expect.completed?.length ?? 0) > 0;
}

/**
 * Returns the expected length of a case, in minutes.
 *
 * Uses the length its seed gives (`within`), or the default for its kind.
 */
export function runMinutes(configuration: ScanConfigCase): number {
  const blanket = configuration.slow ? SLOW_MINUTES : RUN_MINUTES;
  // The coordinates run in parallel, so the longest one gives the length of the case.
  const runs = configuration.expect.completed ?? [];
  return runs.length === 0 ? blanket : Math.max(...runs.map((run) => run.within ?? blanket));
}

/**
 * Returns the tags of one campaign case.
 *
 * A case its seed marks `slow` is excluded from the nightly suite and runs in the slow job.
 */
export function campaignTags(configuration: ScanConfigCase): string[] {
  return configuration.slow ? [...CREDITS, SLOW] : CREDITS;
}

/**
 * Fills the open form from one configuration, generates the campaign, launches it and follows it.
 *
 * The seed decides where it stops:
 * - `launch: false`: before the launch.
 * - `expect.refused`: after the service refuses the launch.
 * - no `expect.completed`: once the campaign has started.
 * - `expect.completed`: once each run is "done" and its files are checked.
 *
 * A page reload does not lose the generated campaign (see `keepCampaign`).
 *
 * @param afterFill - Runs after the form is filled and before the campaign is generated. A film
 *   uses it to rename the blocks.
 */
export async function runCampaign(
  page: Page,
  fixture: ScanConfigFixture,
  configuration: ScanConfigCase,
  { afterFill }: { afterFill?: () => Promise<void> } = {}
): Promise<void> {
  const editor = scanConfigEditor(page);
  const results = scanConfigResults(page);
  const words = scanConfigWords[fixture.activity];

  const campaign = await onOnePage(page, async () => {
    await new ScanConfigDriver(page).apply(configuration);
    await afterFill?.();

    await expect(editor.submit).toHaveText(words.generate);
    await expect(editor.submit).toBeEnabled();

    return await generateCampaign(page, editor.submit);
  });

  // The checks before the runs read only the first coordinate, however many the campaign holds.
  const status = results.coordinates.first().getByTestId('scan-config-status');

  await keepCampaign(page, campaign, words.resultsTab, async (step) => {
    await step(async () => {
      // The editor enables the tab only after it reads the grid back from the server, so this
      // needs the timeout of a request.
      await expect(editor.tab(words.resultsTab)).toBeEnabled({ timeout: CALL_TIMEOUT });

      await expect(results.coordinates).toHaveCount(configuration.expect.coordinateCount);
      await expect(status).toHaveText(/^created$/i);

      await checkGeneratedFiles(page, configuration);
    });

    await step(async () => {
      // Back on the form, the button offers a new campaign instead of the same one.
      await openTab(page, editor, CONFIGURATION_TAB);
      await expect(editor.submit).toHaveText(words.newCampaign);

      await openTab(page, editor, words.resultsTab);
      await expect(results.launch).toContainText(words.launch);
    });

    // The lab cannot afford this case: stop with the Launch button offered.
    if (configuration.launch === false) return;

    // The service refuses to run this case: stop after the refusal.
    const refusal = configuration.expect.refused;
    if (refusal !== undefined) {
      await step(() => launchRefused(page, fixture, configuration, refusal));
      await step(() =>
        expect(status, 'The launch was refused, yet the coordinate left "created".').toHaveText(
          /^created$/i
        )
      );
      return;
    }

    await launchOnce(page, fixture, configuration, step);

    if (!isFollowed(configuration)) return;

    // Follow each coordinate the seed names to "done", then read each one separately: the results
    // tab shows only the files of the selected coordinate.
    const completed = configuration.expect.completed ?? [];
    const launched = Date.now();
    // Check each run as soon as it ends, so an "error" is not reported hours later.
    for (const index of completed.keys()) {
      const coordinate = coordinateStatus(page, index);
      await waitForCampaign(coordinate, runMinutes(configuration), launched);
      await step(() => expect(coordinate).toHaveText(/^done$/i));
    }

    await step(async () => {
      for (const [index, run] of completed.entries()) {
        if (completed.length > 1) await showCoordinate(page, index, run);
        await checkCompletedOutput(page, run);
      }
    });
  });
}

/** Returns the status of a coordinate, by its zero-based position in the results tab. */
function coordinateStatus(page: Page, index: number): Locator {
  return scanConfigResults(page).coordinates.nth(index).getByTestId('scan-config-status');
}

/**
 * Selects one coordinate, so the results tab shows its files.
 *
 * It waits for an output that only this coordinate has: the first file in the seed's `views`, else
 * the first output other than the task log. Scanned values make these names differ between
 * coordinates. Where the page marks the selected card, it waits for that mark too.
 *
 * @throws If the seed names no such output for this coordinate.
 */
export async function showCoordinate(
  page: Page,
  index: number,
  run: ScanConfigCompleted
): Promise<void> {
  const own =
    Object.keys(run.views ?? {})[0] ??
    run.outputs.find((name) => name !== LOG_FILE && !name.endsWith('*'));
  if (!own) {
    throw new Error(
      `Coordinate ${index + 1} names no output of its own to tell it from the others by.`
    );
  }
  const results = scanConfigResults(page);
  const card = results.coordinates.nth(index);
  // core-web-app #2188 marks the selected card with `aria-current`. Older deployments show the
  // selection by colour only.
  const marks = (await results.coordinates.and(page.locator('[aria-current="true"]')).count()) > 0;
  await clickUntil(card, results.file(own));
  if (marks) {
    await expect(card, `Coordinate ${index + 1} never became the one shown.`).toHaveAttribute(
      'aria-current',
      'true'
    );
  }
}

/**
 * Runs a campaign only to get its output, as the precondition of another case.
 *
 * Example: the e-features an e-model optimization needs, or the circuit a simulation runs. It
 * checks only that each call is accepted and that the run reaches "done". The campaign's own
 * scenario checks what the page shows.
 */
export async function runForItsOutput(
  page: Page,
  fixture: ScanConfigFixture,
  configuration: ScanConfigCase
): Promise<void> {
  const editor = scanConfigEditor(page);
  const results = scanConfigResults(page);
  const words = scanConfigWords[fixture.activity];

  const campaign = await onOnePage(page, async () => {
    await new ScanConfigDriver(page).apply(configuration);
    await expect(editor.submit, `${fixture.name}: the form is still incomplete.`).toBeEnabled();

    return await generateCampaign(page, editor.submit);
  });

  const status = results.coordinates.first().getByTestId('scan-config-status');

  await keepCampaign(page, campaign, words.resultsTab, async (step) => {
    await step(async () => {
      await expect(editor.tab(words.resultsTab)).toBeEnabled({ timeout: CALL_TIMEOUT });
      await openTab(page, editor, words.resultsTab);
    });

    await launchOnce(page, fixture, configuration, step);

    await waitForCampaign(status, runMinutes(configuration));
    await step(() =>
      expect(status, `${fixture.name} ran, but did not finish.`).toHaveText(/^done$/i)
    );
  });
}

/**
 * Returns the id of the entity a finished campaign registered under this name.
 *
 * The id is the last one in the address of the card's details link; the ids before it are the lab
 * and the project. A second workflow must pick the entity by id, because every run of a build
 * registers its copy under the same name.
 *
 * @throws If the link of the card holds no id.
 */
export async function registeredId(page: Page, name: string): Promise<string> {
  const results = scanConfigResults(page);

  await results.file(name).click(NO_NAVIGATION);
  await expect(results.preview.entity.viewDetails).toBeVisible();

  const address = (await results.preview.entity.viewDetails.getAttribute('href')) ?? '';
  const id = /\/([0-9a-f-]{36})\/?(?:[?#].*)?$/i.exec(address)?.[1];
  if (!id) throw new Error(`The card of "${name}" links to "${address}", which names no entity.`);

  return id;
}

/**
 * Runs `steps`, and fails with the message `lost` as soon as the page loads a new document.
 *
 * Before the campaign is generated, the form exists only in the editor's state, so a reload
 * deletes it. Without this check, the current step would wait its full timeout on an empty form.
 * A deployment during the test causes such a reload (see `watchPage`).
 */
async function onOnePage<T>(
  page: Page,
  steps: () => Promise<T>,
  lost = 'The page loaded again before the campaign was generated, and the form went with it.'
): Promise<T> {
  // The Promise executor runs synchronously, so `reloaded` is set before any use.
  let reloaded!: () => void;
  const gone = new Promise<never>((_, reject) => {
    reloaded = () => reject(new Error(`${lost}${alsoSeen(page)}`));
  });

  page.once('domcontentloaded', reloaded);
  try {
    return await Promise.race([steps(), gone]);
  } finally {
    page.off('domcontentloaded', reloaded);
  }
}

/** Runs one part of following a campaign, and repeats it when the page reloads during it. */
type Step = (run: () => Promise<void>) => Promise<void>;

/**
 * Follows a generated campaign, and reopens it whenever the page loads a new document.
 *
 * A deployment during the run reloads the page (see `watchPage`), and the editor comes back
 * empty. The campaign is still on the server, so this opens
 * `?origin=<campaign>&tab=<results tab>`, the address "View results" uses in the activity table.
 * That page shows the same coordinates, files, views and Launch button. Credits tests have no
 * retries, because a retry would pay for a second run, so the run must be recovered here.
 *
 * The current step fails with its own timeout and runs again on the reopened page. The status
 * wait does not need this: it reads the page that is open.
 */
async function keepCampaign(
  page: Page,
  campaign: string,
  resultsTab: string,
  steps: (step: Step) => Promise<void>
): Promise<void> {
  const results = new URL(page.url());
  results.searchParams.set('origin', campaign);
  results.searchParams.set('tab', resultsTab);

  let reloads = 0;
  let reopening: Promise<void> = Promise.resolve();
  let navigating = false;

  // Rejects when the campaign does not reopen. Otherwise the status wait would keep reading an
  // empty editor.
  let lost!: (error: unknown) => void;
  const gone = new Promise<never>((_, reject) => {
    lost = reject;
  });

  const reopen = (): void => {
    // The `goto` below also loads a document.
    if (navigating) return;
    navigating = true;
    reloads += 1;

    reopening = page
      .goto(results.href)
      // Only the browser runs the query for the coordinates. Once they show, the page is hydrated
      // and answers clicks.
      .then(() =>
        expect(
          scanConfigResults(page).coordinates.first(),
          `The page loaded again mid-campaign, and campaign ${campaign} did not reopen.`
        ).toBeVisible({ timeout: CALL_TIMEOUT })
      )
      // Tells the report that the campaign recovered, so it does not blame the deployment for a
      // later failure (see `causeOf`).
      .then(() => notePageProblem(page, CAMPAIGN_REOPENED))
      .finally(() => {
        navigating = false;
      });
    reopening.catch(lost);
  };

  const step: Step = async (run) => {
    // Ends when a run passes, or when it fails without a reload.
    for (;;) {
      await reopening;
      const before = reloads;
      try {
        return await run();
      } catch (error) {
        if (reloads === before) throw error;
      }
    }
  };

  const renewal = setInterval(() => {
    saveSession(page, 'primary').catch((error: unknown) => {
      log.warn({ error: String(error) }, 'the saved sign-in was not renewed');
    });
  }, SESSION_RENEWAL);

  page.on('domcontentloaded', reopen);
  try {
    await Promise.race([steps(step), gone]);
  } finally {
    clearInterval(renewal);
    page.off('domcontentloaded', reopen);
  }
}

/**
 * Launches the campaign, and never sends a second launch.
 *
 * Pricing and launching take seconds each, so a deployment can reload the page during either. If
 * the reload comes before the launch request, this clicks Launch again. If the request was sent,
 * it does not: the run may already be paid for. The coordinate leaving "created" proves that the
 * launch worked. That is checked here because {@link waitForCampaign} treats "created" as queued.
 */
async function launchOnce(
  page: Page,
  fixture: ScanConfigFixture,
  configuration: ScanConfigCase,
  step: Step
): Promise<void> {
  let sent = false;
  const sends = (request: Request): void => {
    if (request.method() === 'POST' && LAUNCHES_THE_CAMPAIGN.test(request.url())) sent = true;
  };

  page.on('request', sends);
  try {
    await step(async () => {
      if (!sent) await launchCampaign(page, fixture, configuration);
    });
  } finally {
    page.off('request', sends);
  }

  await step(() =>
    expect(
      coordinateStatus(page, 0),
      'The launch was accepted, but the coordinate never left "created".'
    ).not.toHaveText(/^created$/i, { timeout: CALL_TIMEOUT })
  );
}

/**
 * Clicks Launch, confirms the cost if the workflow asks for it, and waits for an accepted call.
 */
async function launchCampaign(
  page: Page,
  fixture: ScanConfigFixture,
  configuration: ScanConfigCase
): Promise<void> {
  const launched = callSent(page, LAUNCHES_THE_CAMPAIGN);
  await scanConfigResults(page).launch.click(NO_NAVIGATION);
  await confirmCost(page, fixture, configuration);

  await expectAccepted(page, launched, 'Launching the campaign');
}

/**
 * Launches a campaign that the service must refuse, and checks that the app shows the reason.
 *
 * A refused launch reserves no credits: the app reloads the balance only after an accepted one.
 */
async function launchRefused(
  page: Page,
  fixture: ScanConfigFixture,
  configuration: ScanConfigCase,
  refusal: string
): Promise<void> {
  const launched = callSent(page, LAUNCHES_THE_CAMPAIGN);
  await scanConfigResults(page).launch.click(NO_NAVIGATION);
  await confirmCost(page, fixture, configuration);

  const outcome = await launched;
  if (outcome === null || 'dropped' in outcome) {
    throw new Error(
      'Launching the campaign never reached the service, so nothing refused it' +
        `${await whatTheAppSaid(page)}.${alsoSeen(page)}`
    );
  }
  expect(outcome.response.ok(), 'The service accepted a launch the seed expects refused.').toBe(
    false
  );
  await expect(errorNotice(page), 'The app did not say why the launch was refused.').toContainText(
    refusal
  );
}

/** Confirms the cost if the workflow asks for it. Checks the total first when the seed gives it. */
async function confirmCost(
  page: Page,
  fixture: ScanConfigFixture,
  configuration: ScanConfigCase
): Promise<void> {
  if (!fixture.workflow.confirmsCost) return;

  const results = scanConfigResults(page);
  await expect(results.costConfirm).toBeVisible();
  const cost = configuration.expect.cost;
  if (cost !== undefined) {
    await expect(results.costTotal, 'The launch is estimated at another cost.').toHaveText(
      `${cost.toLocaleString('en-US')} credits`
    );
  }
  await results.costConfirm.click(NO_NAVIGATION);
}

/**
 * Clicks Generate and waits until the campaign exists.
 *
 * The button sends two calls: the size of the grid, then the campaign. With eight workers the
 * browser sometimes drops the first one with a CORS preflight error. The app then stops, and the
 * browser hides the real status. In that case this sends the same request again from the runner,
 * where CORS does not apply:
 * - If the service accepts it, this clicks Generate once more.
 * - If the service refuses it, the error reports the real status.
 *
 * Both repeats are safe, because counting a grid changes nothing on the server.
 *
 * @returns The id of the campaign.
 */
async function generateCampaign(page: Page, submit: Locator): Promise<string> {
  const generated = callSent(page, GENERATES_THE_CAMPAIGN, COUNTS_THE_GRID);
  await pressGenerate(page, submit);
  const outcome = await generated;

  if (outcome === null || !('dropped' in outcome) || !COUNTS_THE_GRID.test(outcome.request.url())) {
    return campaignId(
      await expectAccepted(page, Promise.resolve(outcome), 'Generating the campaign')
    );
  }

  const replayed = await send(outcome.request.url(), {
    method: outcome.request.method(),
    headers: replayHeaders(outcome.request.headers()),
    body: outcome.request.postData(),
    timeoutMs: CALL_TIMEOUT,
  });

  if (Result.isError(replayed)) {
    throw new Error(
      `Generating the campaign never reached the service: ${outcome.dropped}. The grid count sent ` +
        `again from the runner got ${describe(replayed.error)}.${alsoSeen(page)}`
    );
  }

  const again = callSent(page, GENERATES_THE_CAMPAIGN, COUNTS_THE_GRID);
  await pressGenerate(page, submit);
  return campaignId(
    await expectAccepted(
      page,
      again,
      `Generating the campaign a second time, after the browser dropped the grid count (${outcome.dropped}),`
    )
  );
}

/**
 * Clicks Generate, and confirms the campaign's name if the app asks for it.
 *
 * Since core-web-app #2106 Generate opens a dialog with the name and description from the Info
 * block, and the dialog's button sends the campaign. Older builds send it on the first click.
 * This waits for whichever comes first, the dialog or the request. Remove the request side once
 * every deployment has the dialog.
 *
 * If the seed gives no name, the dialog's button stays `aria-disabled` and the click on it fails.
 */
export async function pressGenerate(page: Page, submit: Locator): Promise<void> {
  const confirm = scanConfigEditor(page).campaignInfo.submit;

  const sent = page
    .waitForRequest(
      (request) =>
        request.method() === 'POST' &&
        (GENERATES_THE_CAMPAIGN.test(request.url()) || COUNTS_THE_GRID.test(request.url())),
      { timeout: CALL_TIMEOUT }
    )
    .then(
      () => false,
      () => false
    );

  await submit.click(NO_NAVIGATION);

  const asked = confirm.waitFor({ state: 'visible', timeout: CALL_TIMEOUT }).then(
    () => true,
    () => false
  );

  if (await Promise.race([asked, sent])) await confirm.click(NO_NAVIGATION);
}

/** Reads the campaign id from the generate response, whose body is one JSON string. */
async function campaignId(response: Response): Promise<string> {
  const id: unknown = await response.json();
  if (typeof id !== 'string' || id === '') {
    throw new Error(`Generating the campaign answered ${JSON.stringify(id)}, not its ID.`);
  }
  return id;
}

/** Keeps only the headers the app set, so a call can be sent again from outside the browser. */
export function replayHeaders(headers: Record<string, string>): Record<string, string> {
  return Object.fromEntries(
    Object.entries(headers).filter(([name]) => APP_HEADERS.has(name.toLowerCase()))
  );
}

/**
 * Watches for the POST that a button sends. Call it before the click.
 *
 * The app often hides a refusal: a 403 on launch appears only in the console, and a 500 on
 * generate only leaves the results tab disabled. Reading the call gives the real reason.
 *
 * It resolves when the response headers arrive. `expectAccepted` waits for the body.
 *
 * @param url - The call to wait for.
 * @param first - A call the app sends before it. It ends the wait only when it fails.
 */
function callSent(page: Page, url: RegExp, first?: RegExp): Promise<CallOutcome> {
  const matches = (request: Request) =>
    request.method() === 'POST' &&
    (url.test(request.url()) || (first?.test(request.url()) ?? false));

  // Resolves on any answer to `url`, or on a refusal of either call.
  const answered = page
    .waitForResponse(
      (response) => matches(response.request()) && (!response.ok() || url.test(response.url())),
      { timeout: CALL_TIMEOUT }
    )
    .then((response): CallOutcome => ({ response }))
    .catch(() => null);

  // A request the browser drops has no response. Without this wait it would look like a button
  // that sent nothing.
  const dropped = page
    .waitForEvent('requestfailed', {
      predicate: matches,
      timeout: CALL_TIMEOUT,
    })
    .then((request): CallOutcome => ({
      dropped: request.failure()?.errorText ?? 'failed',
      request,
    }))
    .catch(() => null);

  return Promise.race([answered, dropped]);
}

/** The result of a call: answered, dropped by the browser, or `null` when it was never sent. */
type CallOutcome = { response: Response } | { dropped: string; request: Request } | null;

/** Returns the response of an accepted call. Otherwise fails with what the service or app said. */
async function expectAccepted(
  page: Page,
  call: Promise<CallOutcome>,
  what: string
): Promise<Response> {
  const outcome = await call;

  if (outcome === null) {
    // The app can refuse before it sends: with no credits it shows a notice and stops.
    throw new Error(`${what} sent no request${await whatTheAppSaid(page)}.${alsoSeen(page)}`);
  }

  if ('dropped' in outcome) {
    // The app catches this error and shows it in a notification.
    throw new Error(
      `${what} never reached the service: ${outcome.dropped}` +
        `${await whatTheAppSaid(page)}.${alsoSeen(page)}`
    );
  }

  // The app updates its UI only after it decodes the body, so wait for the body before any UI
  // check. A reload abandons the body and `finished()` then never settles, so fail on a reload.
  const completionError = await onOnePage(
    page,
    () => outcome.response.finished(),
    `${what} was cut off: the page loaded again before the answer arrived.`
  );

  if (completionError) {
    throw new Error(`${what} response did not finish: ${completionError}`);
  }

  if (!outcome.response.ok()) {
    const said = await outcome.response
      .text()
      .then((body) => body.replaceAll(/\s+/g, ' ').trim())
      .catch(() => '');
    throw new Error(
      `${what} was refused: ${outcome.response.status()} ${outcome.response.url()} ${said}`
    );
  }

  return outcome.response;
}

/**
 * Returns the app's error notification.
 *
 * Next.js's route announcer also has role "alert", so this looks for the alert that holds antd's
 * close-circle icon.
 */
function errorNotice(page: Page): Locator {
  return page.getByRole('alert').filter({ has: page.getByRole('img', { name: 'close-circle' }) });
}

/** Returns what the app's notice says, ready to append to an error message, or "" for none. */
async function whatTheAppSaid(page: Page): Promise<string> {
  // first(): both notices can be on the page, and either one gives a reason.
  const notice = lowCredits(page).notice.or(errorNotice(page)).first();

  const said = await notice
    .innerText()
    .then((text) => text.trim().replaceAll(/\s+/g, ' '))
    .catch(() => '');

  return said === '' ? '' : `, and said "${said}"`;
}

/** Returns the problems recorded on the page, ready to append to an error message. */
function alsoSeen(page: Page): string {
  const problems = pageProblems(page);
  return problems.length === 0 ? '' : `\nThe page also saw:\n${problems.join('\n')}`;
}

/**
 * Opens one of the editor's tabs.
 *
 * A tooltip under the pointer can cover the tab bar and intercept every click until the action
 * times out. Escape closes it first, and it stays closed until the pointer leaves and returns.
 */
async function openTab(
  page: Page,
  editor: ReturnType<typeof scanConfigEditor>,
  id: string
): Promise<void> {
  await page.keyboard.press('Escape');
  await editor.tab(id).click(NO_NAVIGATION);
}

/** Returns the whole minutes since `from`, for a message. */
function minutesSince(from: number): number {
  return Math.round((Date.now() - from) / 60_000);
}

/**
 * Follows a coordinate until it ends, however long that takes.
 *
 * The final status decides the result:
 * - "done" passes. If it took longer than `minutes` plus {@link QUEUE_MINUTES}, it adds a
 *   `SLOW_RUN` annotation, which the summary and the Teams card show.
 * - "error" returns, and the caller's check for "done" fails.
 * - "cancelled" fails here.
 *
 * It also fails at {@link RUN_STOPS_AT}, as not finished, and when the page shows no status for
 * {@link OUT_OF_SIGHT}. A campaign launched after `RUN_STOPS_AT` is read only once: during an
 * outage, waiting for each one would outlast the CI job.
 *
 * The time spent here is added to the test's timeout, so the other steps keep their short limit.
 *
 * @param minutes - Expected length of the run, without the queue.
 * @param since - Time of the launch, in epoch milliseconds. Coordinates run in parallel, so pass
 *   the same value for each. One already running at the first read counts as started at the launch.
 * @param info - The test's timeout and annotations. Unit tests pass their own.
 */
export async function waitForCampaign(
  status: Locator,
  minutes: number,
  since = Date.now(),
  info: Pick<TestInfo, 'timeout' | 'setTimeout' | 'annotations'> = test.info()
): Promise<void> {
  const expected = minutes + QUEUE_MINUTES;
  const from = Date.now();
  const longest = Math.max(0, RUN_STOPS_AT - from) + OUT_OF_SIGHT;
  const clock = info.timeout;

  let started: number | undefined;
  let looked = false;
  let text = '';
  let seen = from;
  let unread = '';

  info.setTimeout(clock + longest);
  try {
    // Every ending returns from here and is checked below. If `toPass` ended the wait, its error
    // would say only "Timeout exceeded".
    await expect(async () => {
      try {
        text = (await status.innerText()).trim();
      } catch (error) {
        text = '';
        unread = `\n${error instanceof Error ? error.message : String(error)}`;
      }
      const now = Date.now();
      if (text) seen = now;
      if (text && !QUEUED.test(text)) started ??= looked ? now : since;
      looked = true;

      if (now >= RUN_STOPS_AT || now - seen > OUT_OF_SIGHT) return;
      expect(text).toMatch(SETTLED);
    }).toPass({ timeout: longest, intervals: [POLL_INTERVAL] });
  } finally {
    info.setTimeout(clock + Date.now() - from);
  }

  const took = minutesSince(since);
  expect(
    text,
    `The page stopped showing the campaign's status, ${took} min after launch.${unread}`
  ).not.toBe('');
  expect(
    text,
    started === undefined
      ? `${NOT_FINISHED}: the campaign waited ${took} min in the queue ("${text}") and never started.`
      : `${NOT_FINISHED}: the campaign is still "${text}" after ${minutesSince(started)} min of running, ${took} min since launch.`
  ).toMatch(SETTLED);
  expect(text, `The campaign was cancelled, ${took} min after launch.`).not.toMatch(/^cancelled$/i);
  if (/^done$/i.test(text) && took > expected) {
    info.annotations.push({
      type: SLOW_RUN,
      description: `took ${took} min from launch to done, expected ${expected} min at most`,
    });
  }
}
