/** Locators of the Keycloak sign-in page, which a signed-out visitor reaches from the platform. */

import type { Page } from '@playwright/test';

/** URL pattern of the sign-in page, on any host. */
export const SIGN_IN_URL = '**/auth/realms/**';

/** The identity providers on the sign-in page, by the broker name in their link. */
export const SIGN_IN_PROVIDERS = ['github', 'google', 'microsoft'] as const;

/** Returns the locators of the sign-in page. */
export function signInPage(page: Page) {
  return {
    prompt: page.getByText('Log in or sign up'),
    // Each provider is an icon with no text, so it is found by the broker in its link. The page
    // also holds a hidden username and password form, which the platform does not offer.
    provider: (broker: (typeof SIGN_IN_PROVIDERS)[number]) =>
      page.locator(`a[href*="/broker/${broker}/login"]`),
  };
}
