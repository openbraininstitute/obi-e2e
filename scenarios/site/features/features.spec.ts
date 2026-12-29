import { NO_NAVIGATION } from '@fixtures/interactions';
import { VISITOR } from '@fixtures/tags';
import { expect, test } from '@fixtures/test';
import { SIGN_IN_URL, signInPage } from '@locators/sign-in';

import { FEATURES, featuresLocators } from './locators';

test.describe('Features page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/features');
  });

  test('Open the Features page', { tag: VISITOR }, async ({ page }) => {
    const features = featuresLocators(page);

    await expect(features.heading).toBeVisible();
    await expect(features.intro).toBeVisible();
    await expect(features.discoverAll).toBeVisible();
  });

  test('The page presents seven features', { tag: VISITOR }, async ({ page }) => {
    const features = featuresLocators(page);

    await expect(features.headings).toHaveText(['Features', ...FEATURES]);

    await expect(features.getStartedLinks).toHaveCount(FEATURES.length);
    for (const name of FEATURES) {
      await expect(features.getStarted(name), `"Get Started" for ${name}`).toHaveText(
        'Get Started'
      );
    }
  });

  test('Discover all features goes to the first feature', { tag: VISITOR }, async ({ page }) => {
    const features = featuresLocators(page);
    const first = features.feature(FEATURES[0]);

    // The page can ignore the first click after it loads, so retry. `clickUntil` does not work
    // here, because Playwright sees the feature as visible even outside the viewport. A second
    // click is safe: it scrolls to the same place.
    await expect(async () => {
      await features.discoverAll.click({ ...NO_NAVIGATION, timeout: 5_000 });
      await expect(first).toBeInViewport({ timeout: 2_000 });
    }, 'The click never took: the page did not answer it.').toPass({ timeout: 45_000 });
  });

  test('Get Started asks the visitor to sign in', { tag: VISITOR }, async ({ page }) => {
    const features = featuresLocators(page);

    await features.getStarted('Single neuron').click();

    await page.waitForURL(SIGN_IN_URL);
    await expect(signInPage(page).prompt).toBeVisible();
  });
});
