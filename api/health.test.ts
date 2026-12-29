import { afterEach, describe, expect, spyOn, test } from 'bun:test';

import { releaseDay } from './health';

const fetching = spyOn(globalThis, 'fetch');

afterEach(() => {
  fetching.mockReset();
});

describe('releaseDay', () => {
  test('reads the day from a version that starts with it, without a request', async () => {
    expect(await releaseDay({}, '2026.12.11.1')).toBe('2026-12-11');
    expect(await releaseDay({}, '2026.12.11-1')).toBe('2026-12-11');
    expect(await releaseDay({}, '2026.08.05.1')).toBe('2026-08-05');
    expect(fetching).not.toHaveBeenCalled();
  });

  test('does not take a release number for a day', async () => {
    expect(await releaseDay({}, '2026.12.7')).toBeUndefined();
    expect(await releaseDay({}, '0.7.0')).toBeUndefined();
  });

  test('asks GitHub for the tag when the service has a public repository', async () => {
    fetching.mockResolvedValue(
      Response.json({ commit: { committer: { date: '2026-12-23T15:07:54Z' } } })
    );
    expect(await releaseDay({ repo: 'o/entitycore' }, '2026.12.7')).toBe('2026-12-23');
    expect(fetching.mock.calls[0]?.[0]).toBe(
      'https://api.github.com/repos/o/entitycore/commits/2026.12.7'
    );
  });

  test('gives no day when GitHub does not answer, or refuses', async () => {
    fetching.mockRejectedValueOnce(new Error('offline'));
    expect(await releaseDay({ repo: 'o/r' }, '2026.12.7')).toBeUndefined();
    fetching.mockResolvedValueOnce(new Response('rate limited', { status: 403 }));
    expect(await releaseDay({ repo: 'o/r' }, '2026.12.7')).toBeUndefined();
  });
});
