import type { Page } from '@playwright/test';

/** The entries of the section menu, in order, each with the headline of the screen it opens. */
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

/**
 * Returns the locators of the landing page.
 *
 * The page has no test ids yet, so these use roles and the visible text, which the scenario quotes.
 */
export function homeLocators(page: Page) {
  const sectionMenu = page.getByRole('navigation', { name: 'Platform sections' });

  // The heading's own box has no size, because each line is laid out separately. Find the heading
  // by name, and check visibility on `headlineLines`.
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

    // The server sends `data-ready="false"`, and the page's script sets it to "true". The page
    // ignores clicks before that.
    ready: page.locator('[data-tile-landing][data-ready="true"]'),

    sectionMenu,
    // "See what you can do" is in the same menu, but it starts the tour and is not a section.
    sectionEntries: sectionMenu.getByRole('button').filter({ hasNotText: 'See what you can do' }),
    sectionEntry: (name: string) => sectionMenu.getByRole('button', { name, exact: true }),
    seeWhatYouCanDo: page.getByRole('button', { name: 'See what you can do' }),

    // Every screen stays mounted and counts as visible, even when it is moved aside. To check which
    // one shows, test whether its headline is in the viewport.
    screen: (title: string) => page.getByRole('heading', { name: title, exact: true, level: 1 }),
    nextScreen: page.getByRole('button', { name: 'Next screen' }),
    previousScreen: page.getByRole('button', { name: 'Previous screen' }),
  };
}
