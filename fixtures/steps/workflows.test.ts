/** `searchesFor`: which request is the listing's answer to one search. */

import { describe, expect, test } from 'bun:test';

import { searchesFor } from './workflows';

const API = 'https://staging.cell-a.openbraininstitute.org/api/entitycore/circuit?page=1';

describe('searchesFor', () => {
  test('matches the ilike search and the plain search for the term', () => {
    expect(searchesFor(`${API}&ilike_search=*nbS1-O1*`, 'nbS1-O1')).toBe(true);
    expect(searchesFor(`${API}&search=nbS1-O1`, 'nbS1-O1')).toBe(true);
  });

  test('refuses a search for a longer or shorter term, and no search', () => {
    expect(searchesFor(`${API}&ilike_search=*nbS1-O1*`, 'nbS1')).toBe(false);
    expect(searchesFor(`${API}&ilike_search=*nbS1*`, 'nbS1-O1')).toBe(false);
    expect(searchesFor(API, 'nbS1')).toBe(false);
  });

  test('reads a term the URL encodes', () => {
    expect(searchesFor(`${API}&ilike_search=*L5%20TPC*`, 'L5 TPC')).toBe(true);
  });
});
