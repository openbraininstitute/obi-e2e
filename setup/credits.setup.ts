/** Stops the tests that spend credits when the project cannot pay for them. */

import * as fs from 'node:fs';

import { VirtualLabApi } from '@api/virtual-lab';
import { readCreditReport, recordCredits } from '@fixtures/run/credit-report';
import { hasCredentials, PROJECT_CREDITS, workspacePath } from '@fixtures/run/env';
import { accessToken } from '@fixtures/run/token';
import { expect, test as setup } from '@playwright/test';

setup('the project can pay for this run', async () => {
  setup.skip(!hasCredentials('primary'), 'No credentials for the primary user.');

  const report = readCreditReport();
  const problem =
    report?.problem ??
    `The project was never funded, so nothing can be launched. It needs ${PROJECT_CREDITS} credits.`;

  expect(report?.assigned ?? 0, problem).toBeGreaterThanOrEqual(PROJECT_CREDITS);

  // Also read the balance from the accounting service: an assignment can report success while the
  // project still holds 0 credits. The app checks this same balance, and refuses to launch when it
  // is too low. Poll it, because an assignment can take a moment to appear.
  const { labId, projectId } = JSON.parse(fs.readFileSync(workspacePath(), 'utf8')) as {
    labId: string;
    projectId: string;
  };
  const api = new VirtualLabApi(await accessToken('primary'));

  let balance = 0;
  try {
    await expect
      .poll(async () => {
        balance = (await api.projectBalance(labId, projectId)).balance;
        return balance;
      })
      .toBeGreaterThanOrEqual(PROJECT_CREDITS);
  } catch (cause) {
    const short =
      `The project was given ${report?.assigned} credits but holds ${balance}, so nothing ` +
      'can be launched. The assignment did not reach the accounting service.';
    await recordCredits({ problem: short });
    throw new Error(short, { cause });
  }
});
