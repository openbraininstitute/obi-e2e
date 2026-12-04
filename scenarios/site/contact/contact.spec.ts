import { VISITOR } from '@fixtures/tags';
import { expect, test } from '@fixtures/test';

import { ADDRESSES, contactLocators } from './locators';

test.describe('Contact page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/contact');
  });

  test('Open the Contact page', { tag: VISITOR }, async ({ page }) => {
    const contact = contactLocators(page);

    await expect(contact.heading).toBeVisible();
    await expect(contact.intro).toBeVisible();
  });

  test('Both contact addresses are offered', { tag: VISITOR }, async ({ page }) => {
    const contact = contactLocators(page);

    await expect(contact.mailLinks).toHaveCount(Object.keys(ADDRESSES).length);

    for (const [kind, { prompt, address }] of Object.entries(ADDRESSES)) {
      const link = contact.mailLink(kind as keyof typeof ADDRESSES);

      await expect(link).toContainText(prompt);
      await expect(link).toContainText(address);
      await expect(link).toHaveAttribute('href', `mailto:${address}`);
    }
  });
});
