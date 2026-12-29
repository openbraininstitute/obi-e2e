/** Tags that say how and where a test runs. See docs/scenario-tags.md. */

import type { DeploymentEnv } from './run/env';

/** Runs signed out, on pages anyone can open without an account. */
export const VISITOR = ['@public'];

/** Runs as the primary user, in the project this run created. */
export const AUTHENTICATED = ['@private'];

/**
 * Runs as the primary user and launches something the project pays for.
 *
 * It includes `@private`. The `private` Playwright project excludes `@credits`, and the `credits`
 * project runs these tests once the project has credits.
 */
export const CREDITS = [...AUTHENTICATED, '@credits'];

/** Runs as the second user, who owns nothing at first. Used for sign-up and the steps after it. */
export const ONBOARDING = ['@onboarding'];

/** Marks a test that is too long for the regular suite. It runs in a separate job. */
export const SLOW = '@slow';

/** Marks a test that cannot run on production. */
export const STAGING_ONLY = '@staging';
/** Marks a test that cannot run on staging. */
export const PRODUCTION_ONLY = '@production';

/** Returns a pattern for the tag to skip on this deployment: the tag of the other one. */
export function excludedEnvironmentTag(env: DeploymentEnv): RegExp {
  return env === 'production' ? /@staging\b/ : /@production\b/;
}
