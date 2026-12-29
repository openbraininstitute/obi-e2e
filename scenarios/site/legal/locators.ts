import type { Page } from '@playwright/test';

/** Expected content of one legal page. */
export type LegalPage = {
  /** Path of the page, without the leading slash. */
  slug: 'terms' | 'privacy' | 'financing';
  heading: string;
  intro: RegExp;
  /** Accessible name of the button under the introduction. */
  next: string;
  firstSection: string;
  /** Number of numbered sections. */
  sections: number;
};

/** The terms and conditions page. */
export const TERMS: LegalPage = {
  slug: 'terms',
  heading: 'Terms and conditions - Platform',
  intro: /^By using the Open Brain Platform, you agree to our terms and privacy policies/,
  next: 'Browse through our documents',
  firstSection: '1. Definitions',
  sections: 11,
};

/** The privacy policy page. */
export const PRIVACY: LegalPage = {
  slug: 'privacy',
  heading: 'Privacy policy',
  intro: /^By using the Open Brain Platform you agree to our privacy policy/,
  next: 'How we protect your data',
  firstSection: '1. What is this Privacy Notice about?',
  sections: 13,
};

/** The financing policy page. */
export const FINANCING: LegalPage = {
  slug: 'financing',
  heading: 'Financing policy',
  intro: /^Certain services available on the Platform are provided free-of-charge/,
  next: 'Read more',
  firstSection: '1. Membership',
  sections: 6,
};

/** Locators of one legal page. */
export function legalLocators(page: Page, legal: LegalPage) {
  return {
    heading: page.getByTestId(`landing-${legal.slug}-hero-heading`),
    // Only the description in the hero: the financing policy repeats this line in its body.
    intro: page.locator('[data-information-description]').filter({ hasText: legal.intro }),
    next: page.getByTestId(`landing-${legal.slug}-hero-next`),
    // Only numbered headings: the page also has some without a number, such as "Background".
    sections: page.getByRole('heading', { level: 1, name: /^\d+\.\s/ }),
  };
}
