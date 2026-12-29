/** Locators of the Data page: its sections and its links to entity types. */

import type { Page } from '@playwright/test';

/** A section of the Data page. */
export type DataSection = 'experimental' | 'models' | 'simulations';

/** Returns the locators of the Data page. */
export function dataPage(page: Page) {
  const typeList = page.getByTestId('data-type-items-container');

  return {
    layout: page.getByTestId('data-layout'),
    speciesSelector: page.getByTestId('species-selector'),
    sectionTabs: page.getByTestId('data-type-tabs-container'),
    section: (name: DataSection) => page.getByTestId(`data-type-tab-${name}`),
    typeList,
    typeCounter: (entity: string) => page.getByTestId(`entity-link-counter-${entity}`),
    typeLink: (slug: string) =>
      page.getByTestId(`entity-link-counter-${slug.replaceAll('-', '_')}`),
    dataType: (name: string | RegExp) => typeList.getByRole('button', { name }),
  };
}
