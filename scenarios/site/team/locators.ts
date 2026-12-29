import type { Page } from '@playwright/test';

/** Headings of the three team groups. */
export const GROUPS = ['Board', 'Executive board', 'The team'] as const;

const slug = (name: string) => name.toLowerCase().replaceAll(' ', '-');

/** Locators of the Team page. */
export function teamLocators(page: Page) {
  const theTeam = page.locator('section').filter({
    has: page.getByRole('heading', { name: 'The team', exact: true, level: 1 }),
  });

  return {
    heading: page.getByTestId('landing-team-hero-heading'),
    discoverTeam: page.getByTestId('landing-team-hero-next'),
    group: (name: string) => page.getByRole('heading', { name, exact: true, level: 1 }),
    member: (name: string) => page.getByTestId(`team-member-${slug(name)}`),
    memberPhoto: (name: string) => page.getByTestId(`team-member-${slug(name)}-photo`),
    // Excludes the photos: their test id is the id of the card plus `-photo`.
    members: page.getByTestId(/^team-member-(?!.*-photo$)/),
    groupPhoto: theTeam.getByRole('img'),
  };
}

/** Returns the alt text of the photo and the name on each member card. */
export async function memberCaptions(page: Page): Promise<{ alt: string; name: string }[]> {
  return teamLocators(page).members.evaluateAll((cards) =>
    cards.map((card) => ({
      alt: card.querySelector('img')?.getAttribute('alt')?.trim() ?? '',
      // The first line of a card is the name, the next is the role.
      name: (card as HTMLElement).innerText.split('\n')[0]?.trim() ?? '',
    }))
  );
}
