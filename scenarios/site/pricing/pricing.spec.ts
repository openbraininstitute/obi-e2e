import { clickUntil } from '@fixtures/interactions';
import { VISITOR } from '@fixtures/tags';
import { expect, test } from '@fixtures/test';

import { PLANS, pricingLocators, SUBSCRIPTION_ADDRESS } from './locators';

const QUOTED_ON_REQUEST = ['Enterprise', 'Education'] as const;

test.describe('Pricing page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/pricing');
  });

  test('Open the Pricing page', { tag: VISITOR }, async ({ page }) => {
    const pricing = pricingLocators(page);

    await expect(pricing.heading).toBeVisible();
    await expect(pricing.intro).toBeVisible();
    await expect(pricing.discoverPlans).toBeVisible();
  });

  test('All four plans are offered', { tag: VISITOR }, async ({ page }) => {
    const pricing = pricingLocators(page);

    await expect(pricing.planCards).toHaveCount(PLANS.length);

    for (const plan of PLANS) {
      await expect(pricing.card(plan)).toHaveCount(1);
    }
  });

  test('The Pro plan shows a price in Swiss francs', { tag: VISITOR }, async ({ page }) => {
    const pro = pricingLocators(page).card('Pro');

    await expect(pro).toContainText('CHF');
    await expect(pro).toContainText('Monthly');
    await expect(pro).toContainText('Yearly');
  });

  test('The Pro plan can be paid by the year', { tag: VISITOR }, async ({ page }) => {
    const pricing = pricingLocators(page);
    const pro = pricing.card('Pro');

    await expect(pricing.paidPer('Pro')).toHaveText('/ Monthly');
    await expect(pro).toContainText('credits / month');
    const monthly = (await pricing.amount('Pro').innerText()).trim();

    await clickUntil(
      pricing.period('Pro', 'Switch to year subscription'),
      pricing.period('Pro', 'Switch to month subscription')
    );

    await expect(pricing.paidPer('Pro')).toHaveText('/ Yearly');
    await expect(pro).toContainText('credits / year');
    await expect(pricing.amount('Pro')).not.toHaveText(monthly);
    await expect(pricing.period('Pro', 'Switch to month subscription')).toBeVisible();
  });

  test('The Free plan starts with 100 free credits', { tag: VISITOR }, async ({ page }) => {
    const pricing = pricingLocators(page);

    await expect(pricing.card('Free')).toContainText('100 free initial credits');
    await expect(pricing.startFree).toBeVisible();
    await expect(pricing.startFree).toHaveAttribute('href', '/app/virtual-lab');
  });

  test('Enterprise and Education are quoted on request', { tag: VISITOR }, async ({ page }) => {
    const pricing = pricingLocators(page);

    for (const plan of QUOTED_ON_REQUEST) {
      const contact = pricing.contactUs(plan);
      await expect(contact).toHaveCount(1);
      await expect(contact).toHaveAttribute('href', SUBSCRIPTION_ADDRESS);
    }
  });
});
