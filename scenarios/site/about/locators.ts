import { by } from '@locators/helpers';
import type { Page } from '@playwright/test';

export function aboutLocators(page: Page) {
  return {
    heading: page.getByTestId('landing-about-hero-heading'),
    intro: page.getByText(/non-profit organization whose mission is to empower researchers/i),
    discoverOrigin: page.getByTestId('landing-about-hero-next'),

    section: (name: string | RegExp) => by.heading(page, name, 1),

    portalsHeading: by.heading(page, 'Browse our portals', 1),
    portalCards: page.getByTestId('portal-cards').getByTestId('portal-card'),

    // Each contributor is one unmarked child of the list: their name, then their links.
    contributors: page.getByTestId('contributors-list').locator(':scope > *'),
    loadMore: page.getByRole('button', { name: 'Load more', exact: true }),
    letter: (letter: string) => page.getByRole('button', { name: letter, exact: true }),
  };
}

/** The names the contributors list shows, in order. */
export async function contributorNames(page: Page): Promise<string[]> {
  return aboutLocators(page).contributors.evaluateAll((entries) =>
    entries.map((entry) => entry.firstElementChild?.textContent?.trim() ?? '')
  );
}
