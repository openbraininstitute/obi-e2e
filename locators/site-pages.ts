/** The public pages of the site, and the heading each one shows. */

import type { Page } from '@playwright/test';

/** A public page: its path, and the text of its main heading. */
export type SitePage = { path: string; heading: string };

/** The public pages, by the link text in the "Find out more" menu and the footer. */
export const SITE_PAGES = {
  'About OBI': { path: '/about', heading: 'About' },
  'Our story': { path: '/the-real-digital-brain-story', heading: 'The Real Digital Brain Story' },
  Mission: { path: '/mission', heading: 'Mission' },
  Team: { path: '/team', heading: 'Team' },
  Features: { path: '/features', heading: 'Features' },
  Pricing: { path: '/pricing', heading: 'Pricing' },
  News: { path: '/news', heading: 'News' },
  Contact: { path: '/contact', heading: 'Contact' },
  Privacy: { path: '/privacy', heading: 'Privacy policy' },
  Terms: { path: '/terms', heading: 'Terms and conditions - Platform' },
  'Financing policy': { path: '/financing', heading: 'Financing policy' },
} as const satisfies Record<string, SitePage>;

/** The link text of a public page. */
export type SitePageName = keyof typeof SITE_PAGES;

/** Returns the main heading of a public page. Each page has one level-one heading with its name. */
export function pageHeading(page: Page, sitePage: SitePage) {
  return page.getByRole('heading', { name: sitePage.heading, exact: true, level: 1 });
}
