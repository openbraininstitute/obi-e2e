import { by } from '@locators/helpers';
import type { Page } from '@playwright/test';

/** Locators of the About page. */
export function aboutLocators(page: Page) {
  return {
    heading: page.getByTestId('landing-about-hero-heading'),
    intro: page.getByText(/non-profit organization whose mission is to empower researchers/i),
    discoverOrigin: page.getByTestId('landing-about-hero-next'),

    section: (name: string | RegExp) => by.heading(page, name, 1),

    portalsHeading: by.heading(page, 'Browse our portals', 1),
    portalCards: page.getByTestId('portal-cards').getByTestId('portal-card'),

    // The entries have no test id. Each child of the list is one contributor: name, then links.
    contributors: page.getByTestId('contributors-list').locator(':scope > *'),
    loadMore: page.getByRole('button', { name: 'Load more', exact: true }),
    letter: (letter: string) => page.getByRole('button', { name: letter, exact: true }),
  };
}

/** Returns the names in the contributors list, in order. */
export async function contributorNames(page: Page): Promise<string[]> {
  return aboutLocators(page).contributors.evaluateAll((entries) =>
    entries.map((entry) => entry.firstElementChild?.textContent?.trim() ?? '')
  );
}
