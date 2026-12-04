/** The public pages, as the menus name them, and the heading each opens on. */

import type { Page } from '@playwright/test';

export type SitePage = { path: string; heading: string };

/** Keyed by the words the "Find out more" menu and the footer link them with. */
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

export type SitePageName = keyof typeof SITE_PAGES;

/** The heading a public page opens on. Every page carries one level-one heading of its name. */
export function pageHeading(page: Page, sitePage: SitePage) {
  return page.getByRole('heading', { name: sitePage.heading, exact: true, level: 1 });
}
