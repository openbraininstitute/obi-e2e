/** Checks one column filter of a listing. */

import { columnFilter, filterKind } from '@locators/column-filter';
import { entityListing, listingError } from '@locators/listing';
import { expect, type Locator, type Page, test } from '@playwright/test';

import { NO_NAVIGATION } from '../interactions';
import { expectListing } from './listing';

const NO_MATCH = 'zzzz-no-such-value';

/** Checks the result count. If the listing shows an error, fails with that error instead. */
async function expectCount(page: Page, pattern: RegExp, message: string): Promise<void> {
  const failed = listingError(page);

  await Promise.race([
    expect(entityListing(page).resultCount, message).toHaveText(pattern),
    failed.waitFor({ state: 'visible' }).then(async () => {
      throw new Error(`${message}: the listing gave up — ${(await failed.innerText()).trim()}`);
    }),
  ]);
}

/** Whether a facet option is ticked, for a native checkbox or an ARIA one. */
async function isTicked(box: Locator): Promise<boolean> {
  return box
    .isChecked()
    .catch(async () => (await box.getAttribute('aria-checked').catch(() => null)) === 'true');
}

async function resultCount(page: Page): Promise<number> {
  const text = await entityListing(page).resultCount.innerText();
  return Number(text.replace(/[^\d]/g, ''));
}

/** How many equal readings in a row mean that the count is settled. */
const STEADY_READINGS = 3;

/** Reads the count until it stops changing and `accept` allows it. */
async function steady(
  page: Page,
  accept: (count: number) => boolean,
  timeout: number
): Promise<number> {
  let last = Number.NaN;
  let held = 0;

  await expect
    .poll(
      async () => {
        const now = await resultCount(page);
        held = now === last ? held + 1 : 0;
        last = now;
        return accept(now) && held + 1 >= STEADY_READINGS;
      },
      { intervals: [1_000], timeout }
    )
    .toBe(true);

  return last;
}

/**
 * Returns the result count of the unfiltered listing.
 *
 * A listing shows "0 results" while it fetches, also after a filter is cleared. So this first waits
 * for a count above zero, and accepts zero only when that wait ends.
 */
export async function settledCount(page: Page): Promise<number> {
  await expect(entityListing(page).resultCount).toBeVisible();

  // Keep this short: an empty listing waits the full time once per column.
  const populated = await steady(page, (count) => count > 0, 15_000)
    .then((count) => count)
    .catch(() => null);

  return populated ?? (await steady(page, () => true, 30_000).catch(() => resultCount(page)));
}

/**
 * Whether this column's own filter panel is open.
 *
 * It asks the column's trigger, because the panel of the previous column can still be open.
 */
async function isOpen(page: Page, column: string): Promise<boolean> {
  const expanded = await columnFilter(page)
    .trigger(column)
    .getAttribute('aria-expanded', { timeout: 2_000 })
    .catch(() => null);
  return expanded === 'true';
}

/** Opens a column's filter. Retried because a re-render can close the panel. */
async function open(page: Page, column: string) {
  const filter = columnFilter(page);

  await entityListing(page).table.waitFor();

  await expect(async () => {
    if (!(await isOpen(page, column))) await filter.trigger(column).click(NO_NAVIGATION);
    // Wait for Reset, not Apply: since core-web-app #2247 a filter that applies on click has no
    // Apply button.
    await expect(filter.reset).toBeVisible({ timeout: 1_500 });
  }).toPass({ timeout: 45_000 });

  return filter;
}

/**
 * Runs `attempt` in the column's filter panel, and reopens the panel first if it closed.
 *
 * When a background request ends, the listing renders its header again and closes the panel.
 *
 * @param attempt - Can run more than once, so repeating it must be safe.
 */
async function inPanel(
  page: Page,
  column: string,
  attempt: (filter: ReturnType<typeof columnFilter>) => Promise<void>,
  message: string
): Promise<void> {
  await expect(async () => {
    const filter = columnFilter(page);
    if (!(await isOpen(page, column))) {
      await filter.trigger(column).click(NO_NAVIGATION);
      await expect(filter.reset).toBeVisible({ timeout: 5_000 });
    }
    await attempt(filter);
  }, message).toPass({ timeout: 60_000 });
}

/**
 * Filters the listing by one column, checks the result count, then resets the filter.
 *
 * For a `choice` filter it only checks that the panel opens. A facet with no options is not
 * checked either, and the report says so when the listing has rows.
 */
export async function checkFilter(page: Page, column: string): Promise<void> {
  await expectListing(page);
  const before = await settledCount(page);
  const filter = await open(page, column);
  const kind = await filterKind(filter.panel);

  let applied = false;

  switch (kind) {
    case 'facet': {
      // The options can arrive 8 s after the panel opens, and that re-render closes the panel. So
      // reopen it while waiting; otherwise the filter looks empty and is skipped.
      const arrived = await expect(async () => {
        if (!(await isOpen(page, column))) {
          await filter.trigger(column).click({ ...NO_NAVIGATION, timeout: 5_000 });
        }
        await expect(filter.options.first()).toBeVisible({ timeout: 2_000 });
      })
        .toPass({ timeout: 20_000 })
        .then(
          () => true,
          () => false
        );

      // A column with no values has no options: neuron densities have no e-type. If the listing
      // has rows, add a note to the report.
      if (!arrived) {
        if (before > 0) {
          test.info().annotations.push({
            type: 'filter not checked',
            description: `"${column}" offered no options on a listing of ${before}`,
          });
        }
        break;
      }
      applied = true;

      let expected = Number.NaN;
      let offered = 0;

      await inPanel(
        page,
        column,
        async (opened) => {
          // first(): any option works for this check.
          const option = opened.options.first();
          await expect(option).toBeVisible({ timeout: 10_000 });
          offered = await opened.options.count();

          const badge = opened.optionCount(option);
          const shown =
            (await badge.count()) > 0
              ? await badge.innerText().catch(() => '')
              : ((await option.innerText().catch(() => '')).trim().split(/\s+/).at(-1) ?? '');
          expected = Number(shown.replace(/[^\d]/g, ''));

          // Check the state before the click: a second attempt would untick the option.
          const box = option
            .getByTestId('column-filter-option-checkbox')
            .or(option.getByRole('checkbox'));
          if (!(await isTicked(box))) await box.click({ ...NO_NAVIGATION, timeout: 5_000 });

          await opened.apply.click({ ...NO_NAVIGATION, timeout: 5_000 });
        },
        `the "${column}" facet could not be applied`
      );

      if (Number.isFinite(expected) && expected > 0) {
        await expectCount(
          page,
          new RegExp(`^${expected.toLocaleString('en-US')} results`),
          `the "${column}" facet promised ${expected} results`
        );
      }

      // A picked list keeps its other values. The facets request is separate
      // from the rows request: when it fails, the count stays right and every
      // facet list comes back empty or in error.
      await inPanel(
        page,
        column,
        async (opened) => {
          await expect(opened.options).toHaveCount(offered, { timeout: 10_000 });
          await expect(opened.noOptions).toBeHidden();
          await expect(opened.optionsError).toBeHidden();
        },
        `after a pick, the "${column}" facet no longer offered its ${offered} options`
      );
      break;
    }

    case 'value': {
      applied = true;
      await filter.value.fill(NO_MATCH);
      await filter.apply.click(NO_NAVIGATION);
      await expectCount(
        page,
        /^0 results/,
        `the "${column}" filter matched something it should not have`
      );
      break;
    }

    case 'range': {
      applied = true;
      await filter.min.fill('999999999');
      await filter.max.fill('1');
      await filter.apply.click(NO_NAVIGATION);
      await expectCount(
        page,
        /^0 results/,
        `the "${column}" range accepted a minimum above its maximum`
      );
      break;
    }

    case 'choice': {
      const reopened = await open(page, column);
      await expect(reopened.reset).toBeVisible();
      break;
    }

    default:
      throw new Error(`Unknown filter kind for the "${column}" column.`);
  }

  if (!applied) return;

  // Reset, then wait for the original count. Resetting twice changes nothing, so the retry is safe.
  await inPanel(
    page,
    column,
    async (opened) => {
      await opened.reset.click({ ...NO_NAVIGATION, timeout: 5_000 });

      if (await opened.apply.isVisible().catch(() => false)) {
        await opened.apply.click({ ...NO_NAVIGATION, timeout: 5_000 }).catch(() => {});
      }

      await expect.poll(() => resultCount(page), { timeout: 15_000 }).toBe(before);
    },
    `resetting the "${column}" filter did not restore the listing`
  );
}
