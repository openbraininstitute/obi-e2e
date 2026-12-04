import type { Page } from '@playwright/test';

/** The features, in the order the page presents them. */
export const FEATURES = [
  'AI-Assisted Data Explorer',
  'Ion channel',
  'Single neuron',
  'Synaptomes',
  'Small microcircuits',
  'Notebooks',
  'Skeletonization',
] as const;

export function featuresLocators(page: Page) {
  return {
    heading: page.getByTestId('landing-features-hero-heading'),
    intro: page.getByText(
      'Instant AI-powered Virtual Labs, unprecedented simulation scale, fully open data & tools, and everything you need to accelerate neuroscience breakthroughs',
      { exact: true }
    ),
    discoverAll: page.getByTestId('landing-features-hero-next'),

    // Every level-one heading after the page's own is a feature's name.
    headings: page.getByRole('heading', { level: 1 }),
    feature: (name: string) => page.getByRole('heading', { name, exact: true, level: 1 }),

    getStartedLinks: page.getByTestId('feature-get-started'),
    // Each "Get Started" names its feature in its accessible name.
    getStarted: (name: string) =>
      page.getByTestId('feature-get-started').and(page.getByLabel(`Get started with ${name}`)),
  };
}
