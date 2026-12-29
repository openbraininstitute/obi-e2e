import type { Page } from '@playwright/test';

/** Headings of the four purposes of a virtual lab, in page order. */
export const PURPOSES = ['Explore', 'Build', 'Experiment', 'Collaborate'] as const;

/** Locators of the Mission page. */
export function missionLocators(page: Page) {
  return {
    heading: page.getByTestId('landing-mission-hero-heading'),
    headline: page.getByRole('heading', {
      name: /Our mission is to empower researchers and organizations/i,
      level: 1,
    }),
    discoverMission: page.getByTestId('landing-mission-hero-next'),
    purpose: (name: string) =>
      page.getByTestId(`mission-purpose-${PURPOSES.indexOf(name as (typeof PURPOSES)[number])}`),
    statement: page.getByTestId('mission-statement-download'),
  };
}
