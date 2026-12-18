/** Steps the workflow scenarios share. */

import { entityListing } from '@locators/listing';
import { workflowBrowse, workflowsHub, workspaceNav } from '@locators/workflows';
import { expect, type Locator, type Page } from '@playwright/test';

import { clickUntil, NO_NAVIGATION } from '../interactions';
import { routes } from '../routes';
import type { ScanConfigSelection } from '../scan-config';

type Workspace = { labId: string; projectId: string };

const APPEARS_TIMEOUT = 15_000;

/** How long a search's results may take to load, under several runs at once. */
const LISTING_LOADS_WITHIN = 90_000;

/** How long the row named exactly as searched for may take to come after a partial match. */
const EXACT_ROW_WITHIN = 5_000;

async function appears(locator: Locator, timeout = APPEARS_TIMEOUT): Promise<boolean> {
  return locator
    .waitFor({ state: 'visible', timeout })
    .then(() => true)
    .catch(() => false);
}

/**
 * Opens the hub, through the nav when the load lands elsewhere.
 *
 * A project page whose project fetch fails on the server bounces through
 * `/app/virtual-lab/sync` to the project home — after the document has arrived
 * at `/workflows`, so the URL alone is no proof the hub is coming. The hub
 * itself settles it, and a page that was bounced goes back through the nav.
 */
export async function openWorkflowsHub(page: Page, workspace: Workspace): Promise<void> {
  await page.goto(routes.workflows(workspace.labId, workspace.projectId), {
    waitUntil: 'domcontentloaded',
  });

  await expect(async () => {
    if (!page.url().endsWith('/workflows')) {
      const nav = workspaceNav(page);
      const link = (await nav.workflows.count())
        ? nav.workflows
        : page.getByRole('link', { name: /^Workflows/ }).first();
      await link.click();
    }
    await expect(workflowsHub(page).categoryMenu).toBeVisible({ timeout: APPEARS_TIMEOUT });
  }).toPass();
}

/**
 * The tick box of one row.
 *
 * The grid pins its selection column into a row of its own, so the row holding
 * the name holds no checkbox. Both carry the same `row-index`, which is what
 * ties the two halves back together.
 */
function selectionCheckbox(
  listing: ReturnType<typeof entityListing>,
  rowIndex: string | null
): Locator {
  return listing.table
    .locator(`[role="row"][row-index="${rowIndex ?? ''}"]`)
    .getByRole('checkbox')
    .first();
}

/**
 * Picks a row, and picks it again when the grid drops the click.
 *
 * The search is debounced, so a row that matched a moment ago can be a node the
 * grid is about to replace; a click on it leaves no selection behind. Picking
 * an already-picked row changes nothing, so the retry is safe.
 */
async function pickRow(
  name: string,
  pick: () => Promise<void>,
  took: () => Promise<void>
): Promise<void> {
  await expect(async () => {
    await pick();
    await took();
  }, `Selecting "${name}" did not take: the listing kept it unselected.`).toPass({
    timeout: 45_000,
  });
}

/** Why a step could not run, or null when it ran. */
export type WorkflowUnavailable = string | null;

/** Opens a workflow from the hub. */
export async function startWorkflow(
  page: Page,
  activity: string,
  workflow: { label: string; type: string }
): Promise<void> {
  const hub = workflowsHub(page);

  await expect(hub.category(activity), `The hub offers no ${activity} workflows.`).toBeVisible();

  await expect(async () => {
    await hub.category(activity).click(NO_NAVIGATION);
    await expect(hub.typeMenu(activity)).toBeVisible({ timeout: 2_000 });
  }).toPass();

  const card = hub.type(workflow.type);
  await expect(card, `The ${activity} workflows do not include "${workflow.label}".`).toBeVisible();

  await expect(
    card,
    `"${workflow.label}" is disabled, so it cannot be started. A workflow behind a feature ` +
      'flag needs that flag set before the page loads.'
  ).not.toHaveAttribute('aria-disabled', 'true');

  /*
   * Clicked once, never retried. The card opens a route of its own, and a
   * retry that fires while that navigation is still in flight finds the hub
   * gone and waits out the action timeout for a card that has left the page,
   * over and over, until the test runs out of clock. A slow route compile
   * turned four Synaptome tests into eight-minute timeouts that way. The
   * hydration this used to guard against is already settled: the category
   * click above only opened its menu because React was listening.
   */
  await card.click();
  await page.waitForURL(new RegExp(`/workflows/${activity}/(new|configure)/`));
}

/** The cell of `row` that shows `name`: the one a single pick clicks. */
export function entityNameCell(row: Locator, name: string): Locator {
  // The first of the cells showing the name: a description can repeat it.
  return row.getByRole('gridcell').filter({ hasText: name }).first();
}

/**
 * Brings up the listing the workflow picks from, on the scope the selection
 * names. Nothing to do when the workflow picks nothing.
 */
export async function openEntityListing(page: Page, selection: ScanConfigSelection): Promise<void> {
  const browse = workflowBrowse(page);
  const listing = entityListing(page);

  if (selection.mode === 'none') return;

  // The prerequisite is a page of its own, ahead of the listing and its scope
  // control: the EM circuit build asks for the dataset before it shows a morphology.
  if (selection.mode === 'multiple' && selection.prerequisite) {
    await browse.prerequisite(selection.prerequisite).click(NO_NAVIGATION);
  }

  await expect(listing.table).toBeVisible();

  // Clicked until the listing shows that scope alone: a click the listing drops
  // while it is still settling leaves both scopes on, where a name can match
  // a public entity and the project's copy of it.
  if (selection.scope) {
    const scope = browse.scope(selection.scope);
    await clickUntil(scope.target, scope.shown);
  }
}

/**
 * Whether `url` is a listing search for `term`. The grid sends the term as
 * entitycore's `ilike_search=*term*`, or as `search=term` for a type that has
 * no ilike search (core-web-app `query-serializer.ts`).
 */
export function searchesFor(url: string, term: string): boolean {
  const params = new URL(url).searchParams;
  const sent = params.get('ilike_search') ?? params.get('search');
  return sent !== null && sent.replace(/^\*|\*$/g, '') === term;
}

/**
 * Searches the listing for `name` and returns its row, or null when the
 * project holds none.
 *
 * `rowId` is for an entity whose name others share, such as a circuit a build
 * registered: every build of one circuit registers its copy under the same
 * name, and a copy another test is still uploading is the newest row.
 */
export async function searchEntity(
  page: Page,
  name: string,
  rowId?: string
): Promise<Locator | null> {
  const listing = entityListing(page);

  /*
   * The search is debounced: for ~300 ms after typing, the listing shows the
   * rows from before it with no loading overlay, so a row taken then is the
   * old one. The new rows replace it under the click, and on CI the click had
   * scrolled the grid so the searched row never came back into view (nbS1-O1,
   * 2026-12-17). The overlay covers the request itself, so once the search has
   * answered, no overlay means the rows are its own.
   */
  const searched =
    (await listing.search.inputValue()) === name
      ? null
      : page.waitForResponse((response) => searchesFor(response.url(), name), {
          timeout: LISTING_LOADS_WITHIN,
        });
  await listing.search.fill(name);
  if (searched) {
    const answer = await searched.catch(() => null);
    expect(answer, `The listing never sent a search for "${name}".`).not.toBeNull();
    expect(answer?.ok(), `The search for "${name}" answered ${answer?.status()}.`).toBe(true);
  }
  await expect(listing.resultCount).toBeVisible();
  await expect(listing.loading, `The listing never finished loading "${name}".`).toBeHidden({
    timeout: LISTING_LOADS_WITHIN,
  });

  // The name's first row, unless one id was asked for: the search matches by
  // substring, and the id alone names the row then. What the search box finds
  // need not be what the row shows — a skeletonized morphology is found by
  // the neuron id in its description and shown under its mesh's id.
  const row = (
    rowId
      ? listing.rows.and(page.locator(`[row-id="${rowId}"]`))
      : listing.rows.filter({ hasText: name })
  ).first();
  if (!(await appears(row))) return null;
  if (rowId) return row;

  // A name can start others: "nbS1" finds "nbS1-HEX0" and "nbS1-O1" too, in no
  // set order. The row named exactly so wins when the listing holds one. It is
  // given a moment, since a row matching the start can show while the listing
  // is still narrowing; a name nothing matches exactly costs that moment.
  // The first: every build of one circuit registers its copy under the same name.
  const exact = listing.rows.and(page.getByTestId(`data-grid-row-${name}`)).first();
  if (await appears(exact, EXACT_ROW_WITHIN)) return exact;

  // The grid draws only the rows in view. Since 2026-12-18 twenty public pairs
  // "rCA1-CYLINDER-REF__<pair>" come before rCA1-CYLINDER-REF, so it was never
  // drawn and the extraction ran on a pair. Sorting by name does not help:
  // entitycore puts the pairs first in both orders.
  // shortcut: looks through the first page only (30 rows); page on when a name has more matches.
  return (await scrolledTo(page, exact)) ? exact : row;
}

/** Scrolls the listing down until `row` is drawn. Whether it was. */
async function scrolledTo(page: Page, row: Locator): Promise<boolean> {
  await entityListing(page).table.hover();
  // Stops as soon as the row is drawn; the cap only bounds a name with no exact row.
  for (let step = 0; step < 10; step++) {
    await page.mouse.wheel(0, 600);
    if (await appears(row, 1_000)) return true;
  }
  return false;
}

/** Picks the row `searchEntity` found for `name`. Returns a reason when it offers nothing to pick. */
export async function pickEntity(
  page: Page,
  selection: ScanConfigSelection,
  name: string,
  row: Locator
): Promise<WorkflowUnavailable> {
  const browse = workflowBrowse(page);
  const listing = entityListing(page);

  if (selection.mode === 'multiple') {
    const checkbox = selectionCheckbox(listing, await row.getAttribute('row-index'));
    if ((await checkbox.count()) === 0) {
      return `The "${name}" listing offers nothing to tick, so nothing can be selected.`;
    }
    await pickRow(
      name,
      () => checkbox.check(NO_NAVIGATION),
      () => expect(checkbox).toBeChecked({ timeout: 5_000 })
    );
    return null;
  }

  await pickRow(
    name,
    () => entityNameCell(row, name).click(NO_NAVIGATION),
    () => expect(browse.useModel).toBeVisible({ timeout: 5_000 })
  );
  return null;
}

/** Takes what was picked into the editor. */
export async function useChosenEntities(page: Page, selection: ScanConfigSelection): Promise<void> {
  const browse = workflowBrowse(page);

  await (selection.mode === 'single' ? browse.useModel : browse.useSelection).click();

  // The editor is a route, so this waits on the navigation clock rather than
  // the shorter one an assertion gets.
  await page.waitForURL(/\/configure\//);
}

/**
 * Picks what the workflow works from. Returns a reason when the project has none.
 *
 * The listing, each search and pick, and the step into the editor are steps
 * of their own above, so a film can look closer between them.
 */
export async function chooseEntities(
  page: Page,
  selection: ScanConfigSelection,
  rowId?: string
): Promise<WorkflowUnavailable> {
  if (selection.mode === 'none') return null;

  await openEntityListing(page, selection);

  for (const name of selection.entities) {
    const row = await searchEntity(page, name, rowId);
    if (!row) return `This project holds no "${name}" to build from.`;

    const unpickable = await pickEntity(page, selection, name, row);
    if (unpickable) return unpickable;
  }

  await useChosenEntities(page, selection);
  return null;
}
