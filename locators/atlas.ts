/** Locators of the atlas page: species, brain regions and the 3D view. */

import type { Page } from '@playwright/test';
import { kebabCase } from 'es-toolkit';

/** The scientific name of each species, by the common name the app shows. */
export const SPECIES = {
  Human: 'Homo sapiens',
  Mouse: 'Mus musculus',
  Rat: 'Rattus norvegicus',
  'Fruit Fly': 'Drosophila melanogaster',
  'American Bullfrog': 'Aquarana catesbeiana',
  'Chinese Hamster': 'Cricetulus griseus',
  Cat: 'Felis catus',
  'Longfin Squid': 'Loligo pealeii',
  'African Clawed Frog': 'Xenopus laevis',
} as const;

/** The common name of a species. */
export type SpeciesName = keyof typeof SPECIES;

/** An option of the species selector: one species, or all of them. */
export type SpeciesChoice = SpeciesName | 'All';

/** Returns the test id of an option in the species selector. */
export function speciesOptionId(species: SpeciesChoice): string {
  if (species === 'All') return 'species-selector-option__all';
  return `species-selector-option__${kebabCase(SPECIES[species])}`;
}

/**
 * Returns a pattern for the visible name of an option, for deployments without the test ids.
 *
 * An option reads as its common name, then its scientific one ("Human Homo sapiens", "All All
 * species"). The second part alone identifies it.
 */
function speciesOptionName(species: SpeciesChoice): RegExp {
  const scientific = species === 'All' ? 'All species' : SPECIES[species];
  return new RegExp(scientific.replaceAll(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
}

/** Returns the test id of a species card in the all-species grid. */
export function speciesCardId(species: SpeciesName): string {
  return `all-species-atlas-card__${kebabCase(SPECIES[species])}`;
}

/** Returns the locators of the atlas page. */
export function atlas(page: Page) {
  const tree = page.getByTestId('brain-region-hierarchy');
  const grid = page.getByTestId('all-species-atlas-grid');

  return {
    speciesSelector: page.getByTestId('species-selector'),
    speciesOption: (species: SpeciesChoice) =>
      page
        .getByTestId(speciesOptionId(species))
        .or(page.getByRole('option', { name: speciesOptionName(species) }))
        .first(),
    speciesOptions: page.locator('[data-testid^="species-selector-option__"]'),

    regionsSelector: page.getByTestId('atlas-regions-selector'),
    tree,
    regionNodes: page.locator('[data-testid^="brain-region-tree-node-"]'),
    region: (name: string) => tree.getByText(name, { exact: true }),

    viewer: page.getByTestId('three-d-area'),
    canvas: page.getByTestId('three-d-area').locator('canvas'),
    // Rendered once every atlas is known. Before that, a loader with no test id shows.
    speciesGrid: grid,
    // Older deployments have no test id on the cards, so the fallback is the article role inside
    // the grid.
    speciesCards: grid
      .locator('[data-testid^="all-species-atlas-card__"]')
      .or(grid.getByRole('article')),
    speciesCard: (species: SpeciesName) =>
      grid
        .getByTestId(speciesCardId(species))
        .or(grid.getByRole('article').filter({ hasText: SPECIES[species] }))
        .first(),
  };
}

/** The species with an atlas. */
export const SPECIES_WITH_ATLAS = ['Human', 'Mouse', 'Rat'] as const;

/** The species without an atlas. */
export const SPECIES_WITHOUT_ATLAS = [
  'Fruit Fly',
  'American Bullfrog',
  'Chinese Hamster',
  'Cat',
  'Longfin Squid',
  'African Clawed Frog',
] as const;

/** Every species of the app, with or without an atlas. */
export const EVERY_SPECIES: readonly SpeciesName[] = [
  ...SPECIES_WITH_ATLAS,
  ...SPECIES_WITHOUT_ATLAS,
];
