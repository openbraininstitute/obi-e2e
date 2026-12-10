import { clickUntil } from '@fixtures/interactions';
import { VISITOR } from '@fixtures/tags';
import { expect, test } from '@fixtures/test';
import { pageHeading, SITE_PAGES } from '@locators/site-pages';

import { FOOTER_LINKS, siteFooter, SOCIAL_ACCOUNTS } from './locators';

const ADDRESS = 'e2e@example.com';

/** The home page has no footer; the Features page is the first that does. */
const START = SITE_PAGES.Features.path;

test.describe('Site footer', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(START);
    await siteFooter(page).footer.scrollIntoViewIfNeeded();
  });

  test('The footer names the institute and the year', { tag: VISITOR }, async ({ page }) => {
    const footer = siteFooter(page);

    await expect(footer.name).toBeVisible();
    await expect(footer.name).toHaveAttribute('href', '/');
    await expect(footer.copyright).toBeVisible();
  });

  test('The footer lists every public page', { tag: VISITOR }, async ({ page }) => {
    await expect(siteFooter(page).links).toHaveText([...FOOTER_LINKS]);
  });

  for (const label of FOOTER_LINKS) {
    test(`Each footer link opens its page: ${label}`, { tag: VISITOR }, async ({ page }) => {
      const target = SITE_PAGES[label];

      await siteFooter(page).link(label).click();

      await page.waitForURL(`**${target.path}`);
      await expect(pageHeading(page, target)).toBeVisible();
    });
  }

  test('The footer links to all four social accounts', { tag: VISITOR }, async ({ page }) => {
    const footer = siteFooter(page);

    await expect(footer.socials).toHaveCount(Object.keys(SOCIAL_ACCOUNTS).length);

    for (const [account, url] of Object.entries(SOCIAL_ACCOUNTS)) {
      const link = footer.social(account as keyof typeof SOCIAL_ACCOUNTS);

      await expect(link, account).toHaveAttribute('href', url);
      await expect(link, `${account} opens in a new tab`).toHaveAttribute('target', '_blank');
    }
  });

  test('Subscribing needs an address and the privacy box', { tag: VISITOR }, async ({ page }) => {
    const footer = siteFooter(page);

    await clickUntil(footer.subscribeForUpdates, footer.newsletterHeading);

    await expect(footer.newsletterHeading).toBeVisible();
    await expect(footer.subscribe).toBeDisabled();

    await footer.email.fill(ADDRESS);
    await expect(footer.email).toHaveValue(ADDRESS);

    await footer.privacy.check();
    await expect(footer.privacy).toBeChecked();

    await expect(footer.subscribe).toBeEnabled();
  });
});
