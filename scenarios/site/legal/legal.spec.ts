import { VISITOR } from '@fixtures/tags';
import { expect, test } from '@fixtures/test';
import type { Page } from '@playwright/test';

import { FINANCING, type LegalPage, legalLocators, PRIVACY, TERMS } from './locators';

async function opensUnderItsHeading(page: Page, legal: LegalPage): Promise<void> {
  const view = legalLocators(page, legal);

  await page.goto(`/${legal.slug}`);

  await expect(view.heading).toBeVisible();
  await expect(view.heading).toHaveAccessibleName(legal.heading);
  await expect(view.intro).toBeVisible();
  await expect(view.next).toBeVisible();
  await expect(view.next).toHaveAccessibleName(legal.next);
}

async function setOutInNumberedSections(page: Page, legal: LegalPage): Promise<void> {
  const view = legalLocators(page, legal);

  await page.goto(`/${legal.slug}`);

  // The sections come in the document's order, so the first is the one numbered 1.
  await expect(view.sections.first()).toHaveText(legal.firstSection);
  await expect(view.sections).toHaveCount(legal.sections);

  const titles = await view.sections.allInnerTexts();
  titles.forEach((title, index) => {
    expect(title.trim().startsWith(`${index + 1}. `), `section ${index + 1}: "${title}"`).toBe(
      true
    );
    expect(title.trim().replace(/^\d+\.\s*/, ''), `section ${index + 1} has a title`).not.toBe('');
  });
}

test.describe('Legal pages', () => {
  test('Open the Terms page', { tag: VISITOR }, async ({ page }) => {
    await opensUnderItsHeading(page, TERMS);
  });

  test('The terms are set out in numbered sections', { tag: VISITOR }, async ({ page }) => {
    await setOutInNumberedSections(page, TERMS);
  });

  test('Open the Privacy policy', { tag: VISITOR }, async ({ page }) => {
    await opensUnderItsHeading(page, PRIVACY);
  });

  test('The privacy policy is set out in numbered sections', { tag: VISITOR }, async ({ page }) => {
    await setOutInNumberedSections(page, PRIVACY);
  });

  test('Open the Financing policy', { tag: VISITOR }, async ({ page }) => {
    await opensUnderItsHeading(page, FINANCING);
  });

  test(
    'The financing policy is set out in numbered sections',
    { tag: VISITOR },
    async ({ page }) => {
      await setOutInNumberedSections(page, FINANCING);
    }
  );
});
