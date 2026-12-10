import type { Page } from '@playwright/test';

/** Each entry of the section menu, and the headline of the screen it opens, in order. */
export const SECTIONS = [
  ['Virtual Labs', 'Bring your research together'],
  ['Explore', 'Find data for your next discovery'],
  ['Build', 'Turn data into brain models'],
  ['Simulate', 'Put your hypotheses to the test'],
  ['Notebooks', 'Turn results into insights'],
  ['Leverage AI', 'From prompts to experiments'],
  ['Learn & Teach', 'Learn by doing. Teach with ease.'],
  ['Get Started', 'Start your next discovery'],
] as const;

/*
 * The landing page carries no test ids yet, so it is addressed by role and name.
 * The names are its own visible words, which the scenario quotes.
 */
export function homeLocators(page: Page) {
  const sectionMenu = page.getByRole('navigation', { name: 'Platform sections' });

  /*
   * The heading box itself has no size: each line is laid out on its own, so
   * the heading is found by name and the lines are what is seen.
   */
  const headline = page.getByRole('heading', {
    name: 'Explore, Build and Simulate Digital Brain Models.',
    level: 1,
  });

  return {
    headline,
    headlineLines: [
      headline.getByText('Explore, Build and Simulate', { exact: true }),
      headline.getByText('Digital Brain Models.', { exact: true }),
    ],
    tryItNow: page.getByRole('link', { name: 'Try it now' }),
    freeOffer: page.getByText('Start free · 100 credits included'),

    /*
     * The hero sets `data-ready` once its script runs: the server sends
     * "false", and a click before then lands on a page nobody listens to.
     */
    ready: page.locator('[data-tile-landing][data-ready="true"]'),

    sectionMenu,
    // "See what you can do" sits in the same menu but starts the tour, it is no section.
    sectionEntries: sectionMenu.getByRole('button').filter({ hasNotText: 'See what you can do' }),
    sectionEntry: (name: string) => sectionMenu.getByRole('button', { name, exact: true }),
    seeWhatYouCanDo: page.getByRole('button', { name: 'See what you can do' }),

    /*
     * Every screen stays in the page, slid aside and inert, so a headline counts
     * as visible whether its screen shows or not. Whether it is in the window is
     * what says the screen is showing.
     */
    screen: (title: string) => page.getByRole('heading', { name: title, exact: true, level: 1 }),
    nextScreen: page.getByRole('button', { name: 'Next screen' }),
    previousScreen: page.getByRole('button', { name: 'Previous screen' }),
  };
}
