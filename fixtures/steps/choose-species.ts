import { atlas, type SpeciesChoice } from '@locators/atlas';
import { expect, type Page } from '@playwright/test';

import { NO_NAVIGATION } from '../interactions';

/**
 * Picks a species in the atlas selector, and waits until the selector shows it.
 *
 * While the hierarchies load, the selector is a skeleton with no test id. Picking a species starts
 * that load again, so this waits for the real control before and after the pick.
 */
export async function chooseSpecies(page: Page, name: SpeciesChoice): Promise<void> {
  const controls = atlas(page);
  // `includeHidden` is needed because an open Radix list sets aria-hidden on everything outside it,
  // including this trigger.
  const trigger = controls.speciesSelector.getByRole('combobox', { includeHidden: true });

  await expect(trigger).toBeEnabled();

  // Retried because picking a species rewrites the URL, and the app ignores a pick made during that
  // navigation. Each attempt closes an open list first: Radix blocks pointer events on the page
  // while its list is open, so a click on the trigger would never succeed.
  await expect(async () => {
    if ((await trigger.getAttribute('aria-expanded')) === 'true') {
      await page.keyboard.press('Escape');
      await expect(trigger).toHaveAttribute('aria-expanded', 'false', { timeout: 5_000 });
    }

    await trigger.click(NO_NAVIGATION);
    await expect(trigger).toHaveAttribute('aria-expanded', 'true', { timeout: 5_000 });

    await controls.speciesOption(name).click(NO_NAVIGATION);
    await expect(trigger).toHaveAttribute('aria-expanded', 'false', { timeout: 5_000 });

    await expect(controls.speciesSelector).toContainText(name, { timeout: 20_000 });
  }, `The species selector never came back showing "${name}".`).toPass({ timeout: 90_000 });
}
