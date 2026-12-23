import { afterEach, expect, spyOn, test } from 'bun:test';
import * as fs from 'node:fs';

import type { Page } from '@playwright/test';

import { saveSession } from './auth';
import { authStatePath } from './env';

const page = {
  context: () => ({ cookies: async () => [{ name: 'session', value: 'secret' }] }),
} as unknown as Page;

const fetched = spyOn(globalThis, 'fetch');

afterEach(() => {
  fetched.mockRestore();
});

test('a session the app could not renew is not saved over the good one', async () => {
  fetched.mockResolvedValue(
    Response.json({ accessToken: 'old', error: 'RefreshAccessTokenError' })
  );

  const error = await saveSession(page, 'primary').catch(String);

  expect(error).toContain('RefreshAccessTokenError');
  expect(error).not.toContain('secret');
  expect(fs.existsSync(authStatePath('primary'))).toBe(false);
});
