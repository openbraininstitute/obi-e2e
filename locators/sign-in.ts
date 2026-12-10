/** The Keycloak sign-in page a visitor lands on when they try to enter the platform. */

import type { Page } from '@playwright/test';

/** Where the sign-in page lives, on whichever host serves the realm. */
export const SIGN_IN_URL = '**/auth/realms/**';

/** The identity providers the sign-in page offers, by the broker each uses. */
export const SIGN_IN_PROVIDERS = ['github', 'google', 'microsoft'] as const;

export function signInPage(page: Page) {
  return {
    prompt: page.getByText('Log in or sign up'),
    /*
     * Each provider is a bare icon with no caption, so it is matched by the
     * broker it hands off to. The theme keeps a username and password form in
     * the page as well, but hidden — signing in that way is not offered.
     */
    provider: (broker: (typeof SIGN_IN_PROVIDERS)[number]) =>
      page.locator(`a[href*="/broker/${broker}/login"]`),
  };
}
