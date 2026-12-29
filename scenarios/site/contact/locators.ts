import type { Page } from '@playwright/test';

/** Contact options: the question on the page and the email address of its link. */
export const ADDRESSES = {
  support: { prompt: 'Need some support?', address: 'support@openbraininstitute.org' },
  general: { prompt: 'You have a general inquiry?', address: 'info@openbraininstitute.org' },
} as const;

/** Locators of the Contact page. */
export function contactLocators(page: Page) {
  return {
    heading: page.getByTestId('landing-contact-hero-heading'),
    intro: page.getByText(
      "We're here to support your journey in neuroscience. Reach out for assistance, inquiries, or collaboration opportunities.",
      { exact: true }
    ),

    mailLinks: page.getByTestId(/^contact-email-/),
    mailLink: (kind: keyof typeof ADDRESSES) => page.getByTestId(`contact-email-${kind}`),
  };
}
