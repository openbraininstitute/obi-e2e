import { clickUntil, NO_NAVIGATION } from '@fixtures/interactions';
import { VISITOR } from '@fixtures/tags';
import { expect, test } from '@fixtures/test';

import { aboutLocators, contributorNames } from './locators';

/** The heading of each section and the first words of its text. */
const SECTIONS = [
  ['2025: The Open Brain Institute', /Founded in 2025 by Henry Markram/i],
  ['The Real Digital Brain Story', /It took over two decades of research and development/i],
  ['Our Foundations: Blue Brain', /The Blue Brain Project was a pioneering scientific initiative/i],
  [
    'We thank all Blue Brain collaborators and contributors',
    /To all who contributed, we express our deepest gratitude/i,
  ],
] as const;

/** Tests if any part of a name starts with "M", such as "Junying Ma" or "M. Abdelaziz". */
const hasPartStartingWithM = (name: string) => /(^|[\s.-])M/.test(name);

test.describe('About page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/about');
  });

  test('Open the About page', { tag: VISITOR }, async ({ page }) => {
    const about = aboutLocators(page);

    await expect(about.heading).toBeVisible();
    await expect(about.intro).toBeVisible();
    await expect(about.discoverOrigin).toBeVisible();
  });

  test("The page tells the institute's story in sections", { tag: VISITOR }, async ({ page }) => {
    const about = aboutLocators(page);

    for (const [section, prose] of SECTIONS) {
      await expect(about.section(section)).toBeVisible();
      await expect(page.getByText(prose)).toBeVisible();
    }
  });

  test('Browse our portals lists the legacy portals', { tag: VISITOR }, async ({ page }) => {
    const about = aboutLocators(page);

    await about.portalsHeading.scrollIntoViewIfNeeded();
    await expect(about.portalsHeading).toBeVisible();

    await expect(about.portalCards).toHaveCount(8);

    for (const title of await about.portalCards.allInnerTexts()) {
      expect(title.replace(/^Portal/, '').trim()).not.toBe('');
    }

    const hrefs = await about.portalCards.evaluateAll((links) =>
      links.map((link) => link.getAttribute('href'))
    );
    for (const href of hrefs) {
      expect(href).toBeTruthy();
    }
  });

  test('Load more shows more contributors', { tag: VISITOR }, async ({ page }) => {
    const about = aboutLocators(page);

    await about.loadMore.scrollIntoViewIfNeeded();
    await expect(about.contributors.first()).toBeVisible();
    const noted = await about.contributors.count();

    // `nth(noted)` is the first new entry. It exists only after "Load more" has worked.
    await clickUntil(about.loadMore, about.contributors.nth(noted));

    expect(await about.contributors.count()).toBeGreaterThan(noted);
  });

  test('Picking a letter lists the contributors under it', { tag: VISITOR }, async ({ page }) => {
    const about = aboutLocators(page);

    await about.letter('M').scrollIntoViewIfNeeded();

    // The page can ignore the first click after it loads, so retry until the names match. The list
    // is never empty, so its visibility proves nothing. Clicking the same letter twice is safe.
    await expect(async () => {
      await about.letter('M').click({ ...NO_NAVIGATION, timeout: 5_000 });
      const names = await contributorNames(page);

      expect(names.length).toBeGreaterThan(0);
      expect(names.filter((name) => !hasPartStartingWithM(name))).toEqual([]);
    }, 'Picking "M" never listed the contributors under it.').toPass({ timeout: 45_000 });
  });
});
