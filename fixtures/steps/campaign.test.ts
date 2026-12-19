import { expect, test } from 'bun:test';

import type { Locator } from '@playwright/test';

import type { ScanConfigCase } from '../scan-config';
import { campaignTags, campaignTimeout, replayHeaders, waitForCampaign } from './campaign';

function caseWith(options: { followed?: boolean; slow?: boolean } = {}): ScanConfigCase {
  return {
    name: 'one',
    selection: { mode: 'none' },
    ...(options.slow ? { slow: true } : {}),
    config: { info: {} },
    expect: {
      coordinateCount: 1,
      ...(options.followed ? { completed: [{ inputs: [], outputs: [] }] } : {}),
    },
  };
}

test('an ordinary case runs in the nightly suite', () => {
  expect(campaignTags(caseWith({ followed: true }))).not.toContain('@slow');
});

test('a case its seed marks slow sits out the nightly suite', () => {
  expect(campaignTags(caseWith({ followed: true, slow: true }))).toContain('@slow');
});

test('a scenario gets the clock its slowest case needs', () => {
  const quick = { cases: [caseWith({ followed: true })] } as Parameters<typeof campaignTimeout>[0];
  const slow = {
    cases: [caseWith({ followed: true }), caseWith({ followed: true, slow: true })],
  } as Parameters<typeof campaignTimeout>[0];

  expect(campaignTimeout(quick)).toBe((15 + 10 + 3) * 60_000);
  expect(campaignTimeout(slow)).toBe((240 + 10 + 3) * 60_000);
});

test('a case that names its own budget gets that clock instead', () => {
  const timed = caseWith({ followed: true, slow: true });
  timed.expect.completed = [{ inputs: [], outputs: [], within: 30 }];

  const fixture = { cases: [timed] } as Parameters<typeof campaignTimeout>[0];

  expect(campaignTimeout(fixture)).toBe((30 + 10 + 3) * 60_000);
});

test('a replay carries what the app set on the call and nothing of the browser', () => {
  const headers = replayHeaders({
    authorization: 'Bearer x',
    'content-type': 'application/json',
    'virtual-lab-id': 'lab',
    'project-id': 'project',
    origin: 'https://main.preview.openbraininstitute.org',
    referer: 'https://main.preview.openbraininstitute.org/app',
    'user-agent': 'Mozilla/5.0',
    'sec-fetch-mode': 'cors',
  });

  expect(Object.keys(headers).toSorted()).toEqual([
    'authorization',
    'content-type',
    'project-id',
    'virtual-lab-id',
  ]);
});

test("a scan is given the longest of its coordinates' budgets", () => {
  const scan = caseWith({ followed: true });
  scan.expect.coordinateCount = 2;
  scan.expect.completed = [
    { inputs: [], outputs: [], within: 5 },
    { inputs: [], outputs: [], within: 12 },
  ];
  const fixture = { cases: [scan] } as Parameters<typeof campaignTimeout>[0];
  expect(campaignTimeout(fixture)).toBe((12 + 10 + 3) * 60_000);
});

/** A status badge that always reads `text`. */
function badge(text: string): Locator {
  return { innerText: async () => text } as unknown as Locator;
}

/** A launch whose whole clock, queue included, ran out a moment ago: the wait takes one look. */
const OUT_OF_TIME = Date.now() - (5 + 10) * 60_000;

test('a cancelled campaign fails, saying it was cancelled', async () => {
  await expect(waitForCampaign(badge('Cancelled'), 5, OUT_OF_TIME)).rejects.toThrow(
    /was cancelled/
  );
});

test('a finished campaign ends the wait', async () => {
  await expect(waitForCampaign(badge('Done'), 5, OUT_OF_TIME)).resolves.toBeUndefined();
});
