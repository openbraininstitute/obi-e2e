import { VISITOR } from '@fixtures/tags';
import { expect, test } from '@fixtures/test';
import { homeLocators, SECTIONS } from '@locators/home';
import { SIGN_IN_URL, signInPage } from '@locators/sign-in';
import type { Page } from '@playwright/test';

/** A screen counts as showing when its whole headline is in the viewport. */
const SHOWING = { ratio: 1 } as const;

/** Opens the home page and waits until it responds to clicks. */
async function openHome(page: Page): Promise<void> {
  await page.goto('/');
  await expect(homeLocators(page).ready).toHaveCount(1);
}

test.describe('Home page', () => {
  test('Open the home page', { tag: VISITOR }, async ({ page }) => {
    const home = homeLocators(page);

    await page.goto('/');

    await expect(home.headline).toHaveCount(1);
    for (const line of home.headlineLines) await expect(line).toBeVisible();
    await expect(home.tryItNow).toBeVisible();
    await expect(home.freeOffer).toBeVisible();
  });

  test('The section menu lists every part of the platform', { tag: VISITOR }, async ({ page }) => {
    const home = homeLocators(page);

    await page.goto('/');

    await expect(home.sectionEntries).toHaveText(SECTIONS.map(([entry]) => entry));
  });

  for (const [entry, headline] of SECTIONS) {
    test(
      `Each section entry opens its own screen: ${entry}`,
      { tag: VISITOR },
      async ({ page }) => {
        const home = homeLocators(page);

        await openHome(page);

        await home.sectionEntry(entry).click();

        await expect(home.screen(headline)).toBeInViewport(SHOWING);
      }
    );
  }

  test('The screens can be stepped through in order', { tag: VISITOR }, async ({ page }) => {
    const home = homeLocators(page);
    const [[, first], ...rest] = SECTIONS;

    await openHome(page);

    await home.seeWhatYouCanDo.click();
    await expect(home.screen(first)).toBeInViewport(SHOWING);

    for (const [, headline] of rest) {
      await home.nextScreen.click();
      await expect(home.screen(headline)).toBeInViewport(SHOWING);
    }

    await expect(home.screen('Start your next discovery')).toBeInViewport(SHOWING);
    await expect(home.nextScreen).not.toBeVisible();

    await home.previousScreen.click();
    await expect(home.screen('Learn by doing. Teach with ease.')).toBeInViewport(SHOWING);
  });

  test('Try it now asks the visitor to sign in', { tag: VISITOR }, async ({ page }) => {
    const home = homeLocators(page);

    await openHome(page);

    await home.tryItNow.click();

    await page.waitForURL(SIGN_IN_URL);
    await expect(signInPage(page).prompt).toBeVisible();
  });
});
