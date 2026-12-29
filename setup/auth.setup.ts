/** Signs each user in and saves the session the tests reuse. */

import { TOURS, VirtualLabApi } from '@api/virtual-lab';
import { signIn } from '@fixtures/run/auth';
import { hasCredentials, ROLES } from '@fixtures/run/env';
import { accessToken } from '@fixtures/run/token';
import { test as setup } from '@playwright/test';

for (const role of ROLES) {
  setup(`authenticate ${role}`, async ({ page }) => {
    setup.skip(
      !hasCredentials(role),
      `No credentials configured for the ${role} user; its tests will not run.`
    );

    await signIn(page, role);

    // A product tour covers the page with an overlay that blocks every click. The server stores per
    // user whether a tour was dismissed, so a new user always sees it. Dismiss them all here, so
    // every deployment shows the same page.
    //
    // Send one call at a time: each call rewrites the user's whole preference record, so parallel
    // calls overwrite each other.
    const api = new VirtualLabApi(await accessToken(role));
    for (const tour of TOURS) await api.dismissTour(tour);
  });
}
