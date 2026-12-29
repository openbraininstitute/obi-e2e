import type { SitePageName } from '@locators/site-pages';
import type { Page } from '@playwright/test';

/**
 * Entries of the "Find out more" menu in a desktop window, in order.
 *
 * "Features" and "Pricing" are missing because the header links to them.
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
 * Entries of the "Find out more" menu in a phone-sized window, in order.
 *
 * Some deployments also start the list with "Home". It is left out here, and `phoneEntries` in
 * {@link findOutMoreMenu} ignores it, so the test passes on both.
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

/** A phone-sized window. The header moves "Features" and "Pricing" into the menu at this size. */
export const PHONE = { width: 390, height: 844 } as const;

/**
 * Locators of the site header.
 *
 * The home page has a different header, without a test id. It has no footer, so its link names are
 * unique and the whole page can be the scope. On other pages the footer repeats the links, so the
 * scope is `site-header`.
 *
 * @param path - Path of the page that is open. `/` selects the home page header.
 */
export function siteHeader(page: Page, path: string) {
  const header = path === '/' ? page.locator('body') : page.getByTestId('site-header');

  return {
    // The header links have no test ids yet.
    features: header.getByRole('link', { name: 'Features', exact: true }),
    pricing: header.getByRole('link', { name: 'Pricing', exact: true }),
    findOutMore: header.getByRole('button', { name: 'Find out more' }),
    // A page has only one of these: a link on inner pages, a button on the home page.
    enterPlatform: header
      .getByTestId('header-go-to-platform')
      .or(header.getByRole('button', { name: 'Enter the platform' })),
    logo: header.getByRole('link', { name: /^Open Brain Institute( homepage)?$/ }),
  };
}

/** Locators of the open "Find out more" menu. Its links have the `menuitem` role. */
export function findOutMoreMenu(page: Page) {
  const menu = page.getByRole('menu');

  return {
    menu,
    entries: menu.getByRole('menuitem'),
    phoneEntries: menu.getByRole('menuitem').filter({ hasNotText: /^Home$/ }),
    entry: (name: string) => menu.getByRole('menuitem', { name, exact: true }),
  };
}
