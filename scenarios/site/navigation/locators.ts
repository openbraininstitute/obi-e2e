import type { SitePageName } from '@locators/site-pages';
import type { Page } from '@playwright/test';

/**
 * What "Find out more" lists in a desktop window, in order. It leaves out what
 * the header and footer already link to.
 */
export const MENU_ENTRIES = [
  'About OBI',
  'Our story',
  'Mission',
  'Team',
  'News',
  'Contact',
] as const satisfies readonly SitePageName[];

/**
 * What it lists in a phone-sized window, where the header drops its two links.
 *
 * A "Home" entry heads the list on some deployments and not others (a phone
 * style that has reached a branch preview but not main.preview yet), so it is
 * left out here and by `phoneEntries`, which match either deployment.
 */
export const PHONE_MENU_ENTRIES = [
  'About OBI',
  'Our story',
  'Mission',
  'Team',
  'Features',
  'Pricing',
  'News',
  'Contact',
] as const;

/** A phone-sized window, where the header folds "Features" and "Pricing" into the menu. */
export const PHONE = { width: 390, height: 844 } as const;

/**
 * The header, on the page at `path`.
 *
 * The home page draws a header of its own: no test id, and "Enter the platform"
 * is a button there rather than a link. It has no footer either, so its header
 * links are the only ones of their name and the page itself is their scope.
 * Elsewhere the header is `site-header`, and a footer below repeats its links.
 */
export function siteHeader(page: Page, path: string) {
  const header = path === '/' ? page.locator('body') : page.getByTestId('site-header');

  return {
    // The header links carry no test ids yet; their names are their only words.
    features: header.getByRole('link', { name: 'Features', exact: true }),
    pricing: header.getByRole('link', { name: 'Pricing', exact: true }),
    findOutMore: header.getByRole('button', { name: 'Find out more' }),
    // One or the other, never both: a link on inner pages, a button on the home page.
    enterPlatform: header
      .getByTestId('header-go-to-platform')
      .or(header.getByRole('button', { name: 'Enter the platform' })),
    logo: header.getByRole('link', { name: /^Open Brain Institute( homepage)?$/ }),
  };
}

/** The open "Find out more" menu. Its entries are links with the menu item role. */
export function findOutMoreMenu(page: Page) {
  const menu = page.getByRole('menu');

  return {
    menu,
    entries: menu.getByRole('menuitem'),
    phoneEntries: menu.getByRole('menuitem').filter({ hasNotText: /^Home$/ }),
    entry: (name: string) => menu.getByRole('menuitem', { name, exact: true }),
  };
}
