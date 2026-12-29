import { afterAll, afterEach, beforeAll, describe, expect, setSystemTime, test } from 'bun:test';

import { type Browser, chromium, type Locator, type Page } from '@playwright/test';

import type { ScanConfigCase } from '../scan-config';
import { campaignTags, registeredId, replayHeaders, runMinutes, waitForCampaign } from './campaign';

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

test('a case is expected to take what its kind does, or what its seed names', () => {
  expect(runMinutes(caseWith({ followed: true }))).toBe(15);
  expect(runMinutes(caseWith({ followed: true, slow: true }))).toBe(240);

  const timed = caseWith({ followed: true, slow: true });
  timed.expect.completed = [{ inputs: [], outputs: [], within: 30 }];
  expect(runMinutes(timed)).toBe(30);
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

test("a scan is expected to take the longest of its coordinates' lengths", () => {
  const scan = caseWith({ followed: true });
  scan.expect.coordinateCount = 2;
  scan.expect.completed = [
    { inputs: [], outputs: [], within: 5 },
    { inputs: [], outputs: [], within: 12 },
  ];
  expect(runMinutes(scan)).toBe(12);
});

const MINUTE = 60_000;

afterEach(() => {
  setSystemTime();
});

/** A status badge that reads `text`, or runs what it is given. */
function badge(text: string | (() => string)): Locator {
  return {
    innerText: async () => (typeof text === 'string' ? text : text()),
  } as unknown as Locator;
}

/** A test's clock and its annotations, as the wait uses them. */
function testClock(timeout = 28 * MINUTE) {
  const clock = {
    timeout,
    annotations: [] as { type: string; description?: string }[],
    longest: timeout,
    setTimeout(ms: number) {
      clock.timeout = ms;
      clock.longest = Math.max(clock.longest, ms);
    },
  };
  return clock;
}

test('a campaign that ends well on time passes and leaves no note', async () => {
  const clock = testClock();
  await waitForCampaign(badge('Done'), 15, Date.now() - 20 * MINUTE, clock);
  expect(clock.annotations).toEqual([]);
});

test('a campaign that ends well far past its expected length passes, and is noted as slow', async () => {
  const clock = testClock();
  await waitForCampaign(badge('Done'), 15, Date.now() - 200 * MINUTE, clock);
  expect(clock.annotations).toEqual([
    {
      type: 'slow run',
      description: 'took 200 min from launch to done, expected 25 min at most',
    },
  ]);
});

test('the wait asks for hours, and gives the test its own clock back', async () => {
  const clock = testClock();
  const status = badge(() => {
    setSystemTime(Date.now() + 90 * MINUTE);
    return 'Done';
  });
  await waitForCampaign(status, 15, Date.now(), clock);
  expect(clock.longest).toBeGreaterThan(4 * 60 * MINUTE);
  expect(Math.round(clock.timeout / MINUTE)).toBe(28 + 90);
});

test('a cancelled campaign fails at its first look, saying so', async () => {
  const clock = testClock();
  await expect(waitForCampaign(badge('Cancelled'), 15, Date.now(), clock)).rejects.toThrow(
    /was cancelled/
  );
});

test('a late "error" is left to the caller, and is not called slow', async () => {
  const clock = testClock();
  await waitForCampaign(badge('Error'), 15, Date.now() - 200 * MINUTE, clock);
  expect(clock.annotations).toEqual([]);
});

test('a campaign still running when the suite stops waiting is not finished', async () => {
  setSystemTime(Date.now() + 6 * 60 * MINUTE);
  const launched = Date.now() - 300 * MINUTE;
  await expect(waitForCampaign(badge('Running'), 15, launched, testClock())).rejects.toThrow(
    /^Not finished: the campaign is still "Running" after 300 min of running/
  );
  await expect(waitForCampaign(badge('Pending'), 15, launched, testClock())).rejects.toThrow(
    /^Not finished: the campaign waited 300 min in the queue/
  );
  await expect(waitForCampaign(badge('Pending'), 15, Date.now(), testClock())).rejects.toThrow(
    /^Not finished: the campaign waited 0 min in the queue/
  );
});

test('a page that shows no status is a broken page, not a slow campaign', async () => {
  const status = badge(() => {
    setSystemTime(Date.now() + 6 * MINUTE);
    throw new Error('Target crashed');
  });
  await expect(waitForCampaign(status, 15, Date.now(), testClock())).rejects.toThrow(
    /stopped showing the campaign's status[^]*Target crashed/
  );
});

/** Builds the row the results tab lists a file as. */
const row = (id: string, name: string) =>
  `<button data-testid="task-io-file-item-${id}" data-file-name="${name}">${name}</button>`;

describe('the id of a registered entity', () => {
  let browser: Browser;
  let page: Page;

  beforeAll(async () => {
    browser = await chromium.launch();
    page = await browser.newPage();
  });

  afterAll(async () => {
    await browser?.close();
  });

  // A skeletonized morphology with spines opens in a 3D view, with no card and no details link.
  test('is read from its row, whatever the file view shows', async () => {
    const id = '01a2c286-8daa-71a0-ab34-2335b24071bf';
    await page.setContent(`
      ${row('task-logs', 'Task Log')}
      ${row(id, 'Skeletonized morphology')}
      <div data-testid="scan-config-file-view">All arbors</div>`);

    expect(await registeredId(page, 'Skeletonized morphology')).toBe(id);
  });

  test('is refused when the row names no entity', async () => {
    await page.setContent(row('task-logs', 'Task Log'));

    await expect(registeredId(page, 'Task Log')).rejects.toThrow(
      'The row of "Task Log" names no entity'
    );
  });
});
