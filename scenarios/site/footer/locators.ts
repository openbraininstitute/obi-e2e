import type { SitePageName } from '@locators/site-pages';
import type { Page } from '@playwright/test';

/** Every link in the footer, in the order it lists them. */
export const FOOTER_LINKS = [
  'About OBI',
  'Team',
  'Features',
  'Pricing',
  'News',
  'Contact',
  'Privacy',
  'Terms',
  'Financing policy',
] as const satisfies readonly SitePageName[];

const FOOTER_LINK_IDS: Record<(typeof FOOTER_LINKS)[number], string> = {
  'About OBI': 'about',
  Team: 'team',
  Features: 'features',
  Pricing: 'pricing',
  News: 'news',
  Contact: 'contact',
  Privacy: 'privacy',
  Terms: 'terms',
  'Financing policy': 'financing',
};

/** The social accounts, and where each one goes. */
export const SOCIAL_ACCOUNTS = {
  LinkedIn: 'https://www.linkedin.com/company/openbraininstitute/',
  X: 'https://x.com/OpenBrainInst',
  YouTube: 'https://www.youtube.com/@openbraininstitute',
  Bluesky: 'https://bsky.app/profile/openbraininst.bsky.social',
} as const;

const SOCIAL_IDS: Record<keyof typeof SOCIAL_ACCOUNTS, string> = {
  LinkedIn: 'linkedin',
  X: 'x',
  YouTube: 'youtube',
  Bluesky: 'bluesky',
};

export function siteFooter(page: Page) {
  const footer = page.getByTestId('site-footer');

  return {
    footer,
    name: footer.getByRole('link', { name: 'Open Brain Institute', exact: true }),
    copyright: footer.getByText(`© ${new Date().getFullYear()}`, { exact: true }),
    links: footer.getByTestId(/^footer-link-/),
    link: (label: (typeof FOOTER_LINKS)[number]) =>
      footer.getByTestId(`footer-link-${FOOTER_LINK_IDS[label]}`),
    socials: footer.getByTestId(/^footer-social-/),
    social: (account: keyof typeof SOCIAL_ACCOUNTS) =>
      footer.getByTestId(`footer-social-${SOCIAL_IDS[account]}`),
    // A disclosure: the form sits folded under its summary until the visitor opens it.
    subscribeForUpdates: footer.getByText('Subscribe for updates', { exact: true }),
    newsletterHeading: footer.getByRole('heading', { name: 'Subscribe to our newsletter' }),
    email: footer.getByTestId('footer-newsletter-email'),
    privacy: footer.getByTestId('footer-privacy-checkbox'),
    subscribe: footer.getByTestId('footer-newsletter-submit'),
  };
}
