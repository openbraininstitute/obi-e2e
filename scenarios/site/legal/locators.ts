import type { Page } from '@playwright/test';

/** One legal page: where it lives, how it opens, and how its sections begin. */
export type LegalPage = {
  slug: 'terms' | 'privacy' | 'financing';
  heading: string;
  intro: RegExp;
  next: string;
  firstSection: string;
  sections: number;
};

export const TERMS: LegalPage = {
  slug: 'terms',
  heading: 'Terms and conditions - Platform',
  intro: /^By using the Open Brain Platform, you agree to our terms and privacy policies/,
  next: 'Browse through our documents',
  firstSection: '1. Definitions',
  sections: 11,
};

export const PRIVACY: LegalPage = {
  slug: 'privacy',
  heading: 'Privacy policy',
  intro: /^By using the Open Brain Platform you agree to our privacy policy/,
  next: 'How we protect your data',
  firstSection: '1. What is this Privacy Notice about?',
  sections: 13,
};

export const FINANCING: LegalPage = {
  slug: 'financing',
  heading: 'Financing policy',
  intro: /^Certain services available on the Platform are provided free-of-charge/,
  next: 'Read more',
  firstSection: '1. Membership',
  sections: 6,
};

export function legalLocators(page: Page, legal: LegalPage) {
  return {
    heading: page.getByTestId(`landing-${legal.slug}-hero-heading`),
    // The hero's own description: the financing policy repeats its opening line in the body.
    intro: page.locator('[data-information-description]').filter({ hasText: legal.intro }),
    next: page.getByTestId(`landing-${legal.slug}-hero-next`),
    // Unnumbered headings ("Background", "Miscellaneous") frame the numbered ones.
    sections: page.getByRole('heading', { level: 1, name: /^\d+\.\s/ }),
  };
}
