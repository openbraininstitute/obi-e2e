import type { Page } from '@playwright/test';

/** Names of the features, in page order. */
export const FEATURES = [
  'AI-Assisted Data Explorer',
  'Ion channel',
  'Single neuron',
  'Synaptomes',
  'Small microcircuits',
  'Notebooks',
  'Skeletonization',
] as const;

/** Locators of the Features page. */
export function featuresLocators(page: Page) {
  return {
    heading: page.getByTestId('landing-features-hero-heading'),
    intro: page.getByText(
      'Instant AI-powered Virtual Labs, unprecedented simulation scale, fully open data & tools, and everything you need to accelerate neuroscience breakthroughs',
      { exact: true }
    ),
    discoverAll: page.getByTestId('landing-features-hero-next'),

    // Every level-one heading: the first is the page title, the others are feature names.
    headings: page.getByRole('heading', { level: 1 }),
    feature: (name: string) => page.getByRole('heading', { name, exact: true, level: 1 }),

    getStartedLinks: page.getByTestId('feature-get-started'),
    // The accessible name of each "Get Started" link contains the feature name.
    getStarted: (name: string) =>
      page.getByTestId('feature-get-started').and(page.getByLabel(`Get started with ${name}`)),
  };
}
