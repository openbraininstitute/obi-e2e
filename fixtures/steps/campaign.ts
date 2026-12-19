/** Filling a scan config from its seed, generating the campaign, and following it. */

import { describe } from '@api/errors';
import { request as send } from '@api/http';
import { scanConfigEditor, scanConfigResults } from '@locators/scan-config';
import { lowCredits } from '@locators/workflows';
import { expect, type Locator, type Page, type Request, type Response } from '@playwright/test';
import { Result } from 'better-result';

import { checkCompletedOutput, checkGeneratedFiles, LOG_FILE } from '../checks/campaign-output';
import { clickUntil, NO_NAVIGATION } from '../interactions';
import { CAMPAIGN_REOPENED, notePageProblem, pageProblems } from '../run/page-problems';
import type { ScanConfigCase, ScanConfigCompleted, ScanConfigFixture } from '../scan-config';
import { scanConfigWords } from '../scan-config/activities';
import { ScanConfigDriver } from '../scan-config/driver';
import { CREDITS, SLOW } from '../tags';

/**
 * How long an ordinary run may take.
 *
 * A ceiling for a run that stalls, not a guess at how long one takes: the wait
 * ends the moment the coordinate settles, so a healthy run never spends it.
 * Since core-web-app #2047 every simulation runs on the launch system, which
 * starts a machine first. Against the preview on 2026-11-11 a small
 * microcircuit took over five minutes, and the five this used to be failed it
 * while it was still running fine.
 */
const RUN_MINUTES = 15;

/**
 * Minutes every wait adds on top of a run's own budget, for its time in the
 * queue ("pending"). It only adds time: a `slow` run still gets its four hours.
 *
 * With no free slot the launch system starts a machine: 38 to 128 s plus about
 * 20 s of image pull, measured on 2026-11-17. CI logs from Sep to Dec 2026 show
 * 14 runs still "Pending" at their deadline and 3 still "Running", some on
 * five or six minute budgets. Ten minutes covers a cold start a few times.
 *
 * Queue and run share one clock, so a run that queued long has less left to
 * run. Its failure names both times: since launch, and since it started.
 */
const QUEUE_MINUTES = 10;

/**
 * How long a run marked `slow` may take, when its seed names no budget.
 *
 * Generous on purpose: the point of the mark is that nobody wants to guess the
 * number. The job that runs these gets six hours, so this leaves it room. A case
 * somebody has actually timed says `expect.completed.within` instead — four
 * hours spent on a run that stalled after two minutes is four hours the rest of
 * the slow suite does not get, and a report nobody reads until the afternoon.
 */
const SLOW_MINUTES = 240;

/** Filling the form either side of the run costs a few minutes of the clock. */
const FORM_MINUTES = 3;

/** The tab the form itself sits on. Every activity names it the same. */
const CONFIGURATION_TAB = 'configuration';

/** How often the page is asked again while a run is in flight. */
const POLL_INTERVAL = 15_000;

/**
 * How long the request behind a button may take.
 *
 * Generating a grid is server work, not an element appearing. A brain-region
 * circuit was measured at 39s against staging on 2026-09-08, so the request
 * observation gets more time than ordinary editor assertions.
 */
const CALL_TIMEOUT = 120_000;

/**
 * Statuses a coordinate stops at. The badge prints entitycore's activity status
 * as it is (core-web-app `status-badge.tsx`), and `cancelled` is one of them.
 */
const SETTLED = /^(done|error|cancelled)$/i;

/** The POST behind the Generate button. Each activity has a grid endpoint of its own. */
const GENERATES_THE_CAMPAIGN = /scan-config-generate-grid/;

/**
 * The POST the Generate button sends first: how many coordinates the grid
 * would hold, refused above a hundred. The campaign itself is only sent once
 * this has been answered.
 */
const COUNTS_THE_GRID = /grid-scan-coordinate-count/;

/** The headers the app put on a call. The rest are the browser's, and the runner's fetch sets its own. */
const APP_HEADERS = new Set([
  'authorization',
  'accept',
  'content-type',
  'virtual-lab-id',
  'project-id',
]);

/**
 * The POST behind the Launch button.
 *
 * Which service runs a campaign depends on the workflow: obi-one launches a
 * declared task, the small-scale simulator runs a batch of its own.
 */
const LAUNCHES_THE_CAMPAIGN = /\/declared\/task\/launch|\/circuit\/simulation\/run-batch/;

/** Whether this case is followed to the end at all. */
function isFollowed(configuration: ScanConfigCase): boolean {
  return (configuration.expect.completed?.length ?? 0) > 0;
}

/** How long this case's run may take: what its seed measured, or its kind's budget. */
function runMinutes(configuration: ScanConfigCase): number {
  const blanket = configuration.slow ? SLOW_MINUTES : RUN_MINUTES;
  // The coordinates run side by side, so the case gets the longest of theirs.
  const runs = configuration.expect.completed ?? [];
  return runs.length === 0 ? blanket : Math.max(...runs.map((run) => run.within ?? blanket));
}

/**
 * The tag one campaign case runs under.
 *
 * A case its seed marks `slow` sits out the nightly suite and runs in the job
 * that has hours to spare.
 */
export function campaignTags(configuration: ScanConfigCase): string[] {
  return configuration.slow ? [...CREDITS, SLOW] : CREDITS;
}

/** Time on the clock for the slowest case in a scenario. */
export function campaignTimeout(fixture: ScanConfigFixture): number {
  const slowest = Math.max(...fixture.cases.map(runMinutes));
  return (slowest + QUEUE_MINUTES + FORM_MINUTES) * 60_000;
}

/**
 * Fills the open form from one configuration, generates the campaign, launches
 * it, and follows it as far as the seed asks.
 *
 * A configuration that says what the finished run holds is followed to "done"
 * and read; one that says nothing only has to start; one marked `launch: false`
 * stops before it starts at all. See `keepCampaign` for how it survives a
 * reload.
 *
 * `afterFill` runs once the form is filled and before it is generated: a film
 * renames the blocks there, as a scientist would.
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

  // The scenario reads the first coordinate, whatever the campaign holds.
  const status = results.coordinates.first().getByTestId('scan-config-status');

  await keepCampaign(page, campaign, words.resultsTab, async (step) => {
    await step(async () => {
      // The completed response carries the campaign ID, but the editor enables the
      // tab only once it has read the grid back: server work, so the call's clock.
      await expect(editor.tab(words.resultsTab)).toBeEnabled({ timeout: CALL_TIMEOUT });

      await expect(results.coordinates).toHaveCount(configuration.expect.coordinateCount);
      await expect(status).toHaveText(/^created$/i);

      await checkGeneratedFiles(page, configuration);
    });

    await step(async () => {
      // Back on the form, the button offers a new campaign rather than the same one again.
      await openTab(page, editor, CONFIGURATION_TAB);
      await expect(editor.submit).toHaveText(words.newCampaign);

      await openTab(page, editor, words.resultsTab);
      await expect(results.launch).toContainText(words.launch);
    });

    // A case the lab cannot afford to run stops with the button offered, unpressed.
    if (configuration.launch === false) return;

    // A case the service refuses to run stops where the refusal leaves it.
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

    await step(() =>
      expect(
        status,
        'The launch was accepted, but the coordinate never left "created".'
      ).not.toHaveText(/^created$/i)
    );

    if (!isFollowed(configuration)) return;

    // Each coordinate the seed names is followed to "done", then read on its
    // own: the results tab shows the files of the coordinate selected.
    const completed = configuration.expect.completed ?? [];
    const launched = Date.now();
    for (const index of completed.keys()) {
      await waitForCampaign(coordinateStatus(page, index), runMinutes(configuration), launched);
    }

    await step(async () => {
      for (const [index, run] of completed.entries()) {
        if (completed.length > 1) await showCoordinate(page, index, run);
        await expect(coordinateStatus(page, index)).toHaveText(/^done$/i);
        await checkCompletedOutput(page, run);
      }
    });
  });
}

/** The status a coordinate reads, counting from the first the results tab lists. */
function coordinateStatus(page: Page, index: number): Locator {
  return scanConfigResults(page).coordinates.nth(index).getByTestId('scan-config-status');
}

/**
 * Selects one coordinate, so the results tab shows its files.
 *
 * Its own output is what says the click took: the entity its seed entry names
 * a card for, or else its first output besides the task log. Where the page
 * marks the selected card, that mark is waited for as well. That needs a name no other
 * coordinate's outputs share, which scanned values give their registrations.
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
  // A deployment with core-web-app #2188 marks the selected card with
  // `aria-current`; one from before shows the selection by colour alone.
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
 * Runs a campaign for what it leaves behind rather than to test it: the
 * precondition of a case that works from its result, such as the e-features
 * an e-model optimization aims at, or the circuit a simulation runs.
 *
 * Nothing the campaign shows is checked — its own scenario does that — only
 * that each call behind a button is accepted and the run reaches "done".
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
 * The id of the entity a finished campaign registered under this name.
 *
 * Its card links to its details page, and that address ends with the id. The
 * lab and the project come earlier in it, and are ids too. A second workflow
 * picks the entity by this id, since every run of a build registers its copy
 * under the same name.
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
 * Runs `steps`, failing with `lost` the moment the page loads a new document.
 *
 * Until the campaign is generated, the form is all there is, and it lives in
 * the editor's state, so a reload takes it away. The step in flight would then
 * wait out its whole clock on a form that will never fill. A deploy mid-test is
 * what reloads it (see `watchPage`).
 */
async function onOnePage<T>(
  page: Page,
  steps: () => Promise<T>,
  lost = 'The page loaded again before the campaign was generated, and the form went with it.'
): Promise<T> {
  // The executor runs at once, so this is set before anything can call it.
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

/** One part of following a campaign, run again whenever the page reloaded under it. */
type Step = (run: () => Promise<void>) => Promise<void>;

/**
 * Follows a generated campaign, reopening it whenever the page loads a new
 * document.
 *
 * A deploy mid-run reloads the page (see `watchPage`), and the editor comes
 * back empty, because the campaign lived in its state. Two campaigns on 16 Oct
 * were lost that way. The campaign itself is on the server, so the page is sent
 * where the activity table's "View results" sends it, `?origin=<campaign>&tab=
 * <results tab>`, which shows the same coordinates, files, views and Launch
 * button (checked against staging on 16 Oct). Credits tests run without
 * retries, since a retry would pay for a second run, so picking the run back up
 * is the only way to keep it.
 *
 * The step in flight fails on its own clock and runs again on the reopened
 * page. The status wait needs no second run: it reads whatever page is there.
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

  // Rejects when the campaign does not come back, so nothing waits out its
  // clock on an empty editor: the status wait would sit there for hours.
  let lost!: (error: unknown) => void;
  const gone = new Promise<never>((_, reject) => {
    lost = reject;
  });

  const reopen = (): void => {
    // Our own navigation loads a document too.
    if (navigating) return;
    navigating = true;
    reloads += 1;

    reopening = page
      .goto(results.href)
      // The coordinates come from a query only the browser runs, so once they
      // show, the page has hydrated and the next click will take.
      .then(() =>
        expect(
          scanConfigResults(page).coordinates.first(),
          `The page loaded again mid-campaign, and campaign ${campaign} did not reopen.`
        ).toBeVisible({ timeout: CALL_TIMEOUT })
      )
      // So the report blames what fails next, not the deploy (see `causeOf`).
      .then(() => notePageProblem(page, CAMPAIGN_REOPENED))
      .finally(() => {
        navigating = false;
      });
    reopening.catch(lost);
  };

  const step: Step = async (run) => {
    // Ends when a run passes, or fails with no reload under it.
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

  page.on('domcontentloaded', reopen);
  try {
    await Promise.race([steps(step), gone]);
  } finally {
    page.off('domcontentloaded', reopen);
  }
}

/**
 * Launches the campaign, pressing Launch again after a reload only when the
 * first press sent nothing.
 *
 * Pricing the run and launching it take seconds each, time enough for a deploy
 * to land, and forced reloads in a local run landed in both. A launch that
 * reached the service may be paid for, and a second press would pay twice, so
 * it is not pressed again: the coordinate leaving "created" says whether it
 * took.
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
}

/**
 * Presses Launch, confirms the cost where the workflow asks, and waits for the call.
 * A seed that names the cost has the dialog's total read before Confirm.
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
 * Presses Launch, confirms the cost, and expects the service to refuse the
 * call and the app to say why. A launch it refuses reserves no credits: the
 * app refetches the balance only after one it accepted.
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

/** Confirms the cost where the workflow asks, reading the total when the seed names it. */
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
 * Presses Generate and waits for the campaign to exist.
 *
 * The button sends two calls, the grid's size and then the campaign, and it is
 * the first that the browser drops now and then under eight workers — "Response
 * to preflight request doesn't pass access control check" — after which the app
 * stops with the button still offered and nothing else sent. Two nightlies read
 * that as a button that sent nothing. A dropped call carries no status, so the
 * same request is sent again from here, where there is no CORS to hide it: a
 * service that answers means the browser dropped a call the service was fine
 * with, and the button is pressed once more; one that refuses is reported with
 * the status the browser could not show. Counting a grid changes nothing on the
 * server, which is what makes both the replay and the second press safe.
 *
 * Returns the campaign's ID, which the generating call answers with.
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
 * Presses Generate, and confirms the campaign's name when the app asks for it.
 *
 * Since core-web-app #2106 Generate opens a dialog holding the name and
 * description the Info block was filled with, and only the dialog's own button
 * sends the campaign. A build from before it (production, until its next
 * release) sends on the first press. The two are told apart by what happens
 * first, the dialog or the request, so neither build waits on a guess; the
 * request side can go once every deployment has the dialog.
 *
 * A dialog the seed left without a name keeps its button `aria-disabled`, and
 * the click fails there, naming the button.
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

/** The ID a generating call answers with: a JSON string, the bare UUID. */
async function campaignId(response: Response): Promise<string> {
  const id: unknown = await response.json();
  if (typeof id !== 'string' || id === '') {
    throw new Error(`Generating the campaign answered ${JSON.stringify(id)}, not its ID.`);
  }
  return id;
}

/** Only what the app itself set, so a call can be sent again from outside the browser. */
export function replayHeaders(headers: Record<string, string>): Record<string, string> {
  return Object.fromEntries(
    Object.entries(headers).filter(([name]) => APP_HEADERS.has(name.toLowerCase()))
  );
}

/**
 * The call a button sends, watched from before the click.
 *
 * The app swallows what these answer — a 403 refusing a launch reaches the
 * console and nothing else, a 500 refusing to generate leaves the results tab
 * disabled and nothing on the page — so a run that watches only the editor
 * reports every backend refusal as an element that never moved. The call is
 * where the reason is. `page.waitForResponse()` resolves when response headers
 * arrive; `expectAccepted()` waits for the response body before allowing a UI
 * assertion that depends on it.
 */
function callSent(page: Page, url: RegExp, first?: RegExp): Promise<CallOutcome> {
  const matches = (request: Request) =>
    request.method() === 'POST' &&
    (url.test(request.url()) || (first?.test(request.url()) ?? false));

  // The call itself answering, or either call refused. A call that has to be
  // answered before it is not the answer.
  const answered = page
    .waitForResponse(
      (response) => matches(response.request()) && (!response.ok() || url.test(response.url())),
      { timeout: CALL_TIMEOUT }
    )
    .then((response): CallOutcome => ({ response }))
    .catch(() => null);

  // A request the browser drops answers nothing, so the response wait alone
  // reports it as a button that sent nothing at all.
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

/** What a call did: answered, dropped by the browser, or never sent. */
type CallOutcome = { response: Response } | { dropped: string; request: Request } | null;

/** Fails naming what the service said, rather than what the editor did not do. Returns the answer. */
async function expectAccepted(
  page: Page,
  call: Promise<CallOutcome>,
  what: string
): Promise<Response> {
  const outcome = await call;

  if (outcome === null) {
    // The app refused before sending: no credits shows a notice and stops here.
    throw new Error(`${what} sent no request${await whatTheAppSaid(page)}.${alsoSeen(page)}`);
  }

  if ('dropped' in outcome) {
    // The app catches this one and puts it in a notification.
    throw new Error(
      `${what} never reached the service: ${outcome.dropped}` +
        `${await whatTheAppSaid(page)}.${alsoSeen(page)}`
    );
  }

  // waitForResponse observes headers. The core API client decodes the body before
  // resolving api.post<string>(), so wait for that body before checking UI state.
  // A reload abandons the body, and `finished()` then never settles: a launch
  // waited out the rest of its test on one in a local run.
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
 * The app's error notification. Next.js's route announcer is also
 * role="alert" and holds the page title; the notification is the alert
 * carrying antd's close-circle icon.
 */
function errorNotice(page: Page): Locator {
  return page.getByRole('alert').filter({ has: page.getByRole('img', { name: 'close-circle' }) });
}

async function whatTheAppSaid(page: Page): Promise<string> {
  // The low-credits notice, when there is one, says more than the generic one.
  const notice = lowCredits(page).notice.or(errorNotice(page)).first();

  const said = await notice
    .innerText()
    .then((text) => text.trim().replaceAll(/\s+/g, ' '))
    .catch(() => '');

  return said === '' ? '' : `, and said "${said}"`;
}

function alsoSeen(page: Page): string {
  const problems = pageProblems(page);
  return problems.length === 0 ? '' : `\nThe page also saw:\n${problems.join('\n')}`;
}

/**
 * Moves to one of the editor's tabs.
 *
 * The pointer is left wherever the last click landed, and a tooltip that opens
 * under it is drawn into a popper that can cover the tab bar and swallow every
 * click until the action gives up — thirty seconds spent being told that
 * "virtual" intercepts pointer events. Escape closes whatever is showing, and
 * what it dismissed stays shut until the pointer leaves and comes back, which
 * the click itself does.
 */
async function openTab(
  page: Page,
  editor: ReturnType<typeof scanConfigEditor>,
  id: string
): Promise<void> {
  await page.keyboard.press('Escape');
  await editor.tab(id).click(NO_NAVIGATION);
}

/** Whole minutes since `from`, for a message a person reads. */
function minutesSince(from: number): number {
  return Math.round((Date.now() - from) / 60_000);
}

/**
 * Waits for a coordinate to stop moving.
 *
 * The wait reads whatever the page shows; the editor asks the server itself.
 * A reload mid-wait sends the page back to the campaign (see `keepCampaign`),
 * and the locator then reads the reopened page. A run longer than the `@slow`
 * job can hold has to be picked up from the Workflows activity table instead
 * of followed from here.
 *
 * `toPass` rather than a single long `toHaveText`, so a run that ends in
 * "error" is reported as that instead of as a timeout with nothing to say. The
 * clock is the run's own budget plus `QUEUE_MINUTES`. A run that never left
 * the queue says so, which points at the launch system.
 * The coordinates run side by side but the test waits for them in turn, so
 * `since` is the launch and one clock from it covers them all. A coordinate
 * already running at its first look started at launch, as far as the test can
 * tell.
 *
 * An empty status, shown while a reload brings the campaign back, is neither
 * queued nor running.
 *
 * A cancelled run stops the wait at once and fails it, saying so: it will not
 * move again, and waiting out the budget would only report it as still running.
 * One that ends in "error" returns, and the caller's check for "done" fails it.
 */
export async function waitForCampaign(
  status: Locator,
  minutes: number,
  since = Date.now()
): Promise<void> {
  let started: number | undefined;
  let looked = false;
  let text = '';

  await expect(async () => {
    text = (await status.innerText()).trim();
    if (text && !/^(created|pending)$/i.test(text)) started ??= looked ? Date.now() : since;
    looked = true;
    const said =
      started === undefined
        ? `The campaign waited ${minutesSince(since)} min in the queue ("${text}") and never started.`
        : `The campaign is still "${text}" after ${minutesSince(started)} min of running, ${minutesSince(since)} min since launch.`;
    expect(text, said).toMatch(SETTLED);
  }).toPass({
    timeout: Math.max(1, since + (minutes + QUEUE_MINUTES) * 60_000 - Date.now()),
    intervals: [POLL_INTERVAL],
  });
  expect(text, `The campaign was cancelled, ${minutesSince(since)} min after launch.`).not.toMatch(
    /^cancelled$/i
  );
}
