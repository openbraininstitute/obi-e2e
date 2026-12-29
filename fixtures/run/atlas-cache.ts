/**
 * Caches the brain atlas in memory, so each worker downloads it once instead of once per page.
 *
 * Every listing and the Data page need the atlas regions and hierarchies, about 1.9 MB each. The
 * app keeps them only in memory, and each test opens a new browser context, so without this cache
 * they make up most of the traffic to entitycore. The data does not change during a run.
 *
 * Each Playwright worker is a process, so each has its own cache. The first request still goes to
 * the service, and only a 200 is stored, so tests still see a service failure. Two pages of one
 * worker that ask at the same time both fetch.
 */

import type { Page, Route } from '@playwright/test';

/** The two routes whose response depends only on the deployment. */
const STATIC_ATLAS =
  /\/api\/entitycore\/(?:brain-atlas\/[^/]+\/regions|brain-region-hierarchy\/[^/]+\/hierarchy)(?:\?|$)/;

/** Headers that describe the encoded response. They are wrong for the decoded body served here. */
const WIRE_HEADERS = new Set(['content-encoding', 'content-length', 'transfer-encoding']);

type Cached = { status: number; headers: Record<string, string>; body: Buffer };

const cache = new Map<string, Cached>();

/** Number of cache hits and misses in this worker, for manual checks. */
export const atlasCacheStats = { hits: 0, misses: 0 };

/** Serves the atlas requests of a page from this worker's cache. */
export async function cacheAtlas(page: Page): Promise<void> {
  await page.route(STATIC_ATLAS, serve);
}

/**
 * Removes the page's routes at the end of a test and ignores their errors.
 *
 * A test can end while `serve` is still fetching. That fetch then fails outside any test, and
 * Playwright fails the whole run even when every test passed.
 */
export async function releaseAtlas(page: Page): Promise<void> {
  await page.unrouteAll({ behavior: 'ignoreErrors' });
}

/** Answers one atlas request from the cache, or fetches it and stores a 200 response. */
async function serve(route: Route): Promise<void> {
  const request = route.request();
  if (request.method() !== 'GET') return route.fallback();

  const url = request.url();
  const hit = cache.get(url);
  if (hit) {
    atlasCacheStats.hits += 1;
    return route.fulfill(hit);
  }

  atlasCacheStats.misses += 1;
  // Disable the timeout: `route.fetch` stops after 30 s by default, which cuts off a slow response
  // that the page itself would wait for. On failure, abort the route, or the page's request never
  // ends.
  let response;
  let body;
  try {
    response = await route.fetch({ timeout: 0 });
    body = await response.body();
  } catch {
    return route.abort('failed');
  }
  const status = response.status();
  const headers = Object.fromEntries(
    Object.entries(response.headers()).filter(([name]) => !WIRE_HEADERS.has(name.toLowerCase()))
  );

  if (status === 200) cache.set(url, { status, headers, body });
  return route.fulfill({ status, headers, body });
}
