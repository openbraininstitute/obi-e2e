/** Gets a current access token for scripts and setup steps that call the API directly. */

import * as fs from 'node:fs';

import { authStatePath, baseURL, type Role, tokenPath } from './env';
import { log } from './logger';

/** The app's session endpoint. It returns an access token, which is valid for one hour. */
const SESSION_ENDPOINT = '/api/auth/session';

type StorageState = { cookies?: { name: string; value: string; domain: string }[] };

/**
 * Builds the `Cookie` header from the saved cookies for this host, without Keycloak's own cookies.
 *
 * Pass a hostname, never `URL.host`: `host` includes the port, so no `localhost` cookie would
 * match.
 *
 * @returns The header value, or `null` when no saved cookie matches.
 */
function cookieHeader(role: Role, hostname: string): string | null {
  const file = authStatePath(role);
  if (!fs.existsSync(file)) return null;

  const state = JSON.parse(fs.readFileSync(file, 'utf8')) as StorageState;
  const mine = (state.cookies ?? []).filter((cookie) =>
    hostname.endsWith(cookie.domain.replace(/^\./, ''))
  );

  return mine.length === 0 ? null : mine.map(({ name, value }) => `${name}=${value}`).join('; ');
}

/**
 * Returns an access token to call the API with.
 *
 * It asks the app instead of reading the file from sign-in, because a run can last longer than the
 * token's one hour. The app renews the token on each read of the session endpoint, as long as the
 * Keycloak session is alive.
 *
 * When the app gives no token, it logs a warning and returns the token in the file, which may have
 * expired.
 */
export async function accessToken(role: Role = 'primary'): Promise<string> {
  // Log a warning: an expired token from the file makes later API calls fail.
  const fromFile = (why: string): string => {
    log.warn({ role, why }, 'falling back to the token sign-in wrote; it may have expired');
    return fs.readFileSync(tokenPath(role), 'utf8').trim();
  };

  const cookie = cookieHeader(role, new URL(baseURL).hostname);
  if (!cookie) return fromFile('no session cookie for this base URL');

  try {
    const response = await fetch(new URL(SESSION_ENDPOINT, baseURL), {
      headers: { cookie, accept: 'application/json' },
    });
    if (!response.ok) return fromFile(`the session endpoint answered ${response.status}`);

    const session = (await response.json()) as { accessToken?: string };
    return session.accessToken ?? fromFile('the session carried no access token');
  } catch (cause) {
    return fromFile(`the session endpoint could not be reached: ${String(cause)}`);
  }
}
