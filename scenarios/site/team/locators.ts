import type { Page } from '@playwright/test';

/** The three groups the team is split into, as the page heads them. */
export const GROUPS = ['Board', 'Executive board', 'The team'] as const;

const slug = (name: string) => name.toLowerCase().replaceAll(' ', '-');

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
    // A member card is `team-member-<name>`; its photo carries the same id ending in `-photo`.
    members: page.getByTestId(/^team-member-(?!.*-photo$)/),
    groupPhoto: theTeam.getByRole('img'),
  };
}

/** Each member card's photo caption and the name written under it. */
export async function memberCaptions(page: Page): Promise<{ alt: string; name: string }[]> {
  return teamLocators(page).members.evaluateAll((cards) =>
    cards.map((card) => ({
      alt: card.querySelector('img')?.getAttribute('alt')?.trim() ?? '',
      // The card reads the name, then the role, one per line.
      name: (card as HTMLElement).innerText.split('\n')[0]?.trim() ?? '',
    }))
  );
}
