import { describe, expect, test } from 'bun:test';

import { appChanges, type Lookup, missingFrom } from './release-gate';

describe('appChanges', () => {
  test('reads every way the commits name a web-app pull request, once each', () => {
    const messages = `test: follow single-pick filters (core-web-app #2247) and more (#92)
      Uses the test ids from core-web-app#2188.
      See https://github.com/openbraininstitute/core-web-app/pull/1998, core-web-app #2247
      a name cut by the line: core-web-app
      #2037`;
    expect(appChanges(messages)).toEqual([1998, 2037, 2188, 2247]);
  });

  test("leaves this repository's own numbers and other services alone", () => {
    expect(appChanges('fix (#100), obi-one #1247, core-web-app 2026.12.17.2')).toEqual([]);
  });
});

const missing = (found: Lookup) =>
  missingFrom(new Map([[7, found]]), (commit) => commit === 'deployed');

describe('missingFrom', () => {
  test('a merged change is missing until the build contains its commit', () => {
    expect(missing({ state: 'MERGED', mergeCommit: { oid: 'later' } })).toEqual([7]);
    expect(missing({ state: 'MERGED', mergeCommit: { oid: 'deployed' } })).toEqual([]);
  });

  test('an open pull request is in no build', () => {
    expect(missing({ state: 'OPEN', mergeCommit: null })).toEqual([7]);
  });

  test('what no deploy will ever bring holds nothing back', () => {
    expect(missing({ state: 'CLOSED', mergeCommit: null })).toEqual([]);
    expect(missing({})).toEqual([]);
    expect(missing(null)).toEqual([]);
  });
});
