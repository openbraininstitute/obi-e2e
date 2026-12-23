import { expect, test } from 'bun:test';

import type { Page } from '@playwright/test';

import { saveSession } from './auth';

test('a session that cannot be read never prints its cookie', async () => {
  const page = {
    request: {
      get: async () => {
        throw new Error('get: Timeout 30000ms exceeded.\nCall log:\n  - cookie: session=secret');
      },
    },
  } as unknown as Page;

  const error = await saveSession(page, 'primary').catch(String);
  expect(error).toContain('Timeout 30000ms exceeded.');
  expect(error).not.toContain('secret');
});
