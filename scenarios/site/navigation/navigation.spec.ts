import { clickUntil } from '@fixtures/interactions';
import { VISITOR } from '@fixtures/tags';
import { expect, test } from '@fixtures/test';
import { SIGN_IN_PROVIDERS, SIGN_IN_URL, signInPage } from '@locators/sign-in';
import { pageHeading, SITE_PAGES } from '@locators/site-pages';
import type { Page } from '@playwright/test';

import { findOutMoreMenu, MENU_ENTRIES, PHONE, PHONE_MENU_ENTRIES, siteHeader } from './locators';

/** Every public page, the home page first. */
const EVERY_PAGE = ['/', ...Object.values(SITE_PAGES).map(({ path }) => path)];

const FEATURES = SITE_PAGES.Features.path;
const ABOUT = SITE_PAGES['About OBI'].path;

const HOME_HEADLINE = 'Explore, Build and Simulate Digital Brain Models.';

/**
 * A Next dev server floats its own toolbar over the page, and it lands on top of
 * the header in the corner. Nothing renders it on a deployed build, so hiding it
 * changes nothing there.
 */
function hideDevToolbar(): void {
  const style = document.createElement('style');
  style.textContent = 'nextjs-portal { display: none !important; }';

  // This runs before the document is built, so it waits if there is no root yet.
  if (document.documentElement) document.documentElement.append(style);
  else document.addEventListener('DOMContentLoaded', () => document.head.append(style));
}

/** Opens "Find out more" on the page at `path`. The first click after a load can be lost. */
async function openFindOutMore(page: Page, path: string): Promise<void> {
  await clickUntil(siteHeader(page, path).findOutMore, findOutMoreMenu(page).menu);
}

test.describe('Site navigation', () => {
  test.beforeEach(async ({ page }) => {
    // In an init script, because this file navigates several times per test.
    await page.addInitScript(hideDevToolbar);
  });

  for (const path of EVERY_PAGE) {
    test(
      `The header offers the same entries everywhere: ${path}`,
      { tag: VISITOR },
      async ({ page }) => {
        const header = siteHeader(page, path);

        await page.goto(path);

        await expect(header.features).toBeVisible();
        await expect(header.pricing).toBeVisible();
        await expect(header.findOutMore).toBeVisible();
        await expect(header.enterPlatform).toBeVisible();
      }
    );
  }

  test('Find out more lists the pages the header does not', { tag: VISITOR }, async ({ page }) => {
    await page.goto(FEATURES);

    await openFindOutMore(page, FEATURES);

    await expect(findOutMoreMenu(page).entries).toHaveText([...MENU_ENTRIES]);
  });

  test(
    'On a phone, Find out more lists Features and Pricing too',
    { tag: VISITOR },
    async ({ page }) => {
      const header = siteHeader(page, FEATURES);

      await page.setViewportSize(PHONE);
      await page.goto(FEATURES);

      await expect(header.findOutMore).toBeVisible();
      await expect(header.enterPlatform).toBeVisible();
      await expect(header.features).toBeHidden();
      await expect(header.pricing).toBeHidden();

      await openFindOutMore(page, FEATURES);

      await expect(findOutMoreMenu(page).phoneEntries).toHaveText([...PHONE_MENU_ENTRIES]);
    }
  );

  for (const name of MENU_ENTRIES) {
    test(`Find out more reaches each of its pages: ${name}`, { tag: VISITOR }, async ({ page }) => {
      const target = SITE_PAGES[name];

      await page.goto(FEATURES);
      await openFindOutMore(page, FEATURES);

      await findOutMoreMenu(page).entry(name).click();

      await page.waitForURL(`**${target.path}`);
      await expect(pageHeading(page, target)).toBeVisible();
    });
  }

  test('The header links reach Features and Pricing', { tag: VISITOR }, async ({ page }) => {
    const header = siteHeader(page, ABOUT);

    await page.goto(ABOUT);

    await header.features.click();
    await page.waitForURL(`**${FEATURES}`);
    await expect(pageHeading(page, SITE_PAGES.Features)).toBeVisible();

    await header.pricing.click();
    await page.waitForURL(`**${SITE_PAGES.Pricing.path}`);
    await expect(pageHeading(page, SITE_PAGES.Pricing)).toBeVisible();
  });

  test('The logo brings the visitor back to the home page', { tag: VISITOR }, async ({ page }) => {
    await page.goto(ABOUT);

    await siteHeader(page, ABOUT).logo.click();

    await page.waitForURL((url) => url.pathname === '/');
    // The home headline box has no size of its own; that it is there says home opened.
    await expect(page.getByRole('heading', { name: HOME_HEADLINE, level: 1 })).toHaveCount(1);
  });

  for (const path of ['/', FEATURES]) {
    test(
      `Enter the platform asks the visitor to sign in: ${path}`,
      { tag: VISITOR },
      async ({ page }) => {
        const signIn = signInPage(page);

        await page.goto(path);

        await siteHeader(page, path).enterPlatform.click();

        await page.waitForURL(SIGN_IN_URL);
        await expect(signIn.prompt).toBeVisible();
        for (const broker of SIGN_IN_PROVIDERS) {
          await expect(signIn.provider(broker)).toHaveCount(1);
        }
      }
    );
  }
});
