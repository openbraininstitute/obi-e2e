/** Signs a user in through Keycloak and saves the session. */

import * as fs from 'node:fs';

import type { Page } from '@playwright/test';

import { authStatePath, baseURL, credentials, type Role, tokenPath } from './env';

const LOGIN_FORM = '#kc-form-login';
const SUBMIT_BUTTON = '#kc-login';
const HTML_PARSED = { waitUntil: 'domcontentloaded' } as const;

/** Fills and submits the Keycloak login form. */
async function submitCredentials(page: Page, role: Role): Promise<void> {
  const { username, password } = credentials(role);

  await page.locator(LOGIN_FORM).waitFor({ state: 'attached' });

  await page.evaluate(
    ({ user, secret, formSelector, submitSelector }) => {
      const form = document.querySelector<HTMLFormElement>(formSelector);
      const usernameInput = form?.querySelector<HTMLInputElement>('#username');
      const passwordInput = form?.querySelector<HTMLInputElement>('#password');

      if (!form || !usernameInput || !passwordInput) {
        throw new Error(`Keycloak login form not found at ${formSelector}`);
      }

      usernameInput.value = user;
      passwordInput.value = secret;

      const submitter = form.querySelector<HTMLInputElement>(submitSelector);
      if (submitter && typeof form.requestSubmit === 'function') {
        form.requestSubmit(submitter);
      } else {
        form.submit();
      }
    },
    { user: username, secret: password, formSelector: LOGIN_FORM, submitSelector: SUBMIT_BUTTON }
  );
}

/** Throws Keycloak's own message when it rejects the credentials. */
async function failOnRejectedCredentials(page: Page, role: Role): Promise<void> {
  const error = page.locator('#input-error, .kcInputErrorMessageClass, .alert-error');
  if ((await error.count()) === 0) return;

  const message = (await error.first().textContent())?.trim();
  throw new Error(
    `Keycloak rejected the ${role} user's credentials: ${message ?? 'no reason given'}`
  );
}

/** Clicks through the extra pages Keycloak can show after login. */
async function clearRequiredActions(page: Page): Promise<void> {
  while (page.url().includes('/login-actions/')) {
    const current = page.url();
    const accept = page.getByRole('button', { name: /accept|confirm|submit/i }).first();
    await accept.waitFor({ state: 'visible' });
    await accept.click();
    await page.waitForURL((url) => url.href !== current, HTML_PARSED);
  }
}

/**
 * Reads the access token from the app's session endpoint.
 *
 * Use `fetch` here, never `page.request`: Playwright writes a failed request and its headers into
 * the HTML report. That report is public, and the headers hold the session cookie.
 */
async function readAccessToken(page: Page, role: Role): Promise<string> {
  const endpoint = new URL('/api/auth/session', baseURL).href;
  const cookies = await page.context().cookies(endpoint);
  const response = await fetch(endpoint, {
    headers: { cookie: cookies.map(({ name, value }) => `${name}=${value}`).join('; ') },
    signal: AbortSignal.timeout(30_000),
  });
  const session = (await response.json()) as { accessToken?: string; error?: string };

  // When the app cannot renew a session, it returns the old token together with an error.
  if (!session.accessToken || session.error) {
    throw new Error(
      `No access token in the ${role} user's session. ` +
        `Keys: ${Object.keys(session).join(', ') || 'none'}, error: ${session.error ?? 'none'}`
    );
  }

  return session.accessToken;
}

/**
 * Saves the page's cookies and access token for later tests and for the teardown.
 *
 * Each file is written under a temporary name and then renamed, so a test never reads a partial
 * file. Local storage is left out: a later test must not start with this page's local state.
 *
 * @throws When the session has no valid access token. The saved files are then left as they were.
 */
export async function saveSession(page: Page, role: Role): Promise<void> {
  const token = await readAccessToken(page, role);
  const state = JSON.stringify({ cookies: await page.context().cookies(), origins: [] });

  for (const [file, content] of [
    [authStatePath(role), state],
    [tokenPath(role), token],
  ] as const) {
    const draft = `${file}.${process.pid}`;
    await Bun.write(draft, content);
    fs.renameSync(draft, file);
  }
}

/** Signs the user in, then saves the session and access token for the run. */
export async function signIn(page: Page, role: Role): Promise<void> {
  await page.goto('/app/log-in', HTML_PARSED);
  await page.waitForURL('**/auth/realms/**');

  await submitCredentials(page, role);

  await page.waitForURL((url) => !url.pathname.includes('/openid-connect/'), HTML_PARSED);
  await failOnRejectedCredentials(page, role);
  await clearRequiredActions(page);
  // Wait for any app page except the login page. When NextAuth cannot complete the callback, it
  // sends the browser to `/app/log-in?error=…`, which then signs in again by itself. The session is
  // still empty on that page.
  await page.waitForURL(
    (url) => url.pathname.startsWith('/app/') && !url.pathname.startsWith('/app/log-in'),
    HTML_PARSED
  );

  await saveSession(page, role);
}
