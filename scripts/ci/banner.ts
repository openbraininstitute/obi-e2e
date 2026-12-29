/**
 * Prints the environment and URL under test before the first test starts.
 *
 * This is a reporter because the output of a test only appears when that test ends.
 */

import type { FullConfig, Reporter } from '@playwright/test/reporter';

/** Playwright reporter that prints the environment and base URL of the run. */
export default class Banner implements Reporter {
  onBegin(config: FullConfig): void {
    const { environment, baseUrl } = config.metadata as { environment: string; baseUrl: string };
    console.log(`\n  env   ${environment}\n  url   ${baseUrl}`);
  }
}
