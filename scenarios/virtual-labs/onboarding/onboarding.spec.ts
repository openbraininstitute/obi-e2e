import { clickUntil } from '@fixtures/interactions';
import { RUN_ID } from '@fixtures/run/env';
import { trackOnboardingLab, trackOnboardingProject } from '@fixtures/run/onboarding-workspace';
import { ONBOARDING } from '@fixtures/tags';
import { expect, test } from '@fixtures/test';
import { homeLocators } from '@locators/home';

import { onboardingLocators } from './locators';

type OnboardingPage = Parameters<typeof onboardingLocators>[0];

const COUNTRY = 'Switzerland';
const AFFILIATION = 'E2E Test Organization';

/** Path of a workspace. It captures the lab id, then the project id. */
const WORKSPACE_PATH = /^\/app\/virtual-lab\/([^/]+)\/([^/?#]+)$/;

/**
 * Maximum time to create the lab, in milliseconds.
 *
 * The server creates the lab, its first project and its billing account one after the other.
 */
const PROVISION_TIMEOUT = 90_000;

/**
 * Returns an email address for invites that reaches nobody, because `example.com` is reserved.
 *
 * The suite has no mailbox, so the tests check the invite in the members list, not the email.
 */
function inviteAddress(): string {
  return `e2e-${RUN_ID}@example.com`;
}

/** Finds the pending invite. The members list can be a table or a plain list. */
function pendingInvite(page: OnboardingPage, email: string) {
  return page
    .getByRole('row')
    .filter({ hasText: email })
    .or(page.getByRole('listitem').filter({ hasText: email }));
}

/** Checks that the pending invite is listed, then cancels it. */
async function expectPendingThenWithdraw(page: OnboardingPage, email: string): Promise<void> {
  const pending = pendingInvite(page, email);
  await expect(pending).toBeVisible();
  const cancel = pending.getByRole('button', { name: 'Cancel invitation' });
  await expect(cancel).toBeVisible();
  await expect(cancel).toBeEnabled();
  await cancel.click();
  await expect(pending).toHaveCount(0);
}

function workspaceOf(url: string): { labId: string; projectId: string } {
  const match = new URL(url).pathname.match(WORKSPACE_PATH);
  if (!match?.[1] || !match[2]) {
    throw new Error(`The onboarding user did not reach a workspace: ${url}`);
  }
  return { labId: match[1], projectId: match[2] };
}

/**
 * Completes the first-run wizard and opens the new project.
 *
 * It records the lab and its first project, so the teardown removes both.
 */
async function createVirtualLab(page: OnboardingPage): Promise<void> {
  const locators = onboardingLocators(page);

  await locators.country.fill(COUNTRY);
  await locators.countryOption(COUNTRY).click();
  await locators.affiliation.fill(AFFILIATION);
  await expect(locators.createVirtualLab).toBeEnabled();
  await locators.createVirtualLab.click();

  await expect(locators.goToProject).toBeEnabled({ timeout: PROVISION_TIMEOUT });
  await locators.goToProject.click();
  // `waitForURL` also waits for the load event, which comes long after the project home is usable.
  await expect.poll(() => new URL(page.url()).pathname).toMatch(WORKSPACE_PATH);

  const { labId, projectId } = workspaceOf(page.url());
  await trackOnboardingLab(labId, true);
  await trackOnboardingProject(labId, projectId);
}

/**
 * Waits for the workspace, and creates the virtual lab first if the user has none.
 *
 * The app sends a user without a lab to the first-run wizard. A retry of this serial group finds
 * the lab from the first attempt and skips the wizard.
 */
async function enterWorkspace(page: OnboardingPage): Promise<void> {
  const locators = onboardingLocators(page);

  await expect(locators.profileButton.or(locators.createVirtualLab)).toBeVisible();
  if (await locators.createVirtualLab.isVisible()) await createVirtualLab(page);
}

async function openCurrentWorkspace(page: OnboardingPage) {
  await page.goto('/app/virtual-lab/sync');
  await enterWorkspace(page);
  await expect.poll(() => new URL(page.url()).pathname).toMatch(WORKSPACE_PATH);
  return workspaceOf(page.url());
}

test.describe.configure({ mode: 'serial' });

test.describe('Onboarding user', () => {
  test(
    'Onboarding user reaches the authenticated application after opening the home page',
    { tag: ONBOARDING },
    async ({ page }) => {
      const locators = onboardingLocators(page);
      // Creating the lab in the wizard can take most of the default test timeout.
      test.slow();

      await page.goto('/');
      for (const line of homeLocators(page).headlineLines) await expect(line).toBeVisible();

      // The auth setup has already signed this user in through Keycloak.
      await page.goto('/app/log-in');
      await enterWorkspace(page);
      await expect(page).toHaveURL(/\/app\/virtual-lab\//);
      await expect(locators.currentVirtualLab).toBeVisible();
      await expect(locators.currentProject).toBeVisible();
    }
  );

  test(
    'Onboarding user creates a project in the virtual lab',
    { tag: ONBOARDING },
    async ({ page }, testInfo) => {
      const locators = onboardingLocators(page);
      const { labId, projectId: initialProjectId } = await openCurrentWorkspace(page);
      // A serial group retries from its first test, and the first attempt may already have created
      // its project. So each retry needs a new name.
      const retry = testInfo.retry ? ` retry ${testInfo.retry}` : '';
      const projectName = `Onboarding project ${RUN_ID}${retry}`;

      await clickUntil(locators.currentProject, locators.addProject);
      await locators.addProject.click();
      await expect(locators.modalShell).toBeVisible();

      await locators.projectName.fill(projectName);
      await locators.projectDescription.fill(
        'Created by the onboarding-user end-to-end scenario and removed after the run.'
      );
      await locators.createProject.click();

      await expect(locators.currentProject).toContainText(projectName);
      await expect
        .poll(() => new URL(page.url()).pathname.match(WORKSPACE_PATH)?.[2] ?? '')
        .not.toBe(initialProjectId);

      await trackOnboardingProject(labId, workspaceOf(page.url()).projectId);
    }
  );

  test(
    'Onboarding user opens the project invitation form',
    { tag: ONBOARDING },
    async ({ page }) => {
      const locators = onboardingLocators(page);
      const { labId, projectId } = await openCurrentWorkspace(page);

      await page.goto(`/app/virtual-lab/${labId}/${projectId}/team`);
      await clickUntil(locators.addProjectMember, locators.projectInviteHeading);

      await expect(locators.projectInviteHeading).toBeVisible();
      const invitee = inviteAddress();
      await locators.projectInviteEmail.fill(invitee);
      await locators.sendProjectInvite.click();
      await expectPendingThenWithdraw(page, invitee);
    }
  );

  test(
    'Onboarding user opens the virtual lab administrator invitation controls',
    { tag: ONBOARDING },
    async ({ page }) => {
      const locators = onboardingLocators(page);
      const { labId, projectId } = await openCurrentWorkspace(page);

      await page.goto(`/app/virtual-lab/${labId}/${projectId}`);
      await clickUntil(locators.currentVirtualLab, locators.labMembersTab);
      await locators.labMembersTab.click();

      await expect(locators.teamMembers).toBeVisible();
      await expect(locators.addAdministrator).toBeVisible();
      await locators.addAdministrator.click();

      const invitee = inviteAddress();
      await locators.labAdminInviteEmail.fill(invitee);
      await locators.sendLabAdministratorInvite.click();
      await expectPendingThenWithdraw(page, invitee);
    }
  );

  test(
    'Onboarding user reaches the credit verification gate',
    { tag: ONBOARDING },
    async ({ page }) => {
      const locators = onboardingLocators(page);
      const { labId, projectId } = await openCurrentWorkspace(page);

      await page.goto(`/app/virtual-lab/${labId}/${projectId}/credits`);
      await clickUntil(locators.buyCredits, locators.purchaseCredits);
      await locators.purchaseCredits.click();

      await expect(locators.creditVerificationDialog).toBeVisible();
      await expect(locators.creditVerificationHeading).toBeVisible();
      await expect(locators.purchaseEmail).toBeVisible();
      await expect(locators.sendVerificationEmail).toBeVisible();
    }
  );

  test('Onboarding user can open subscription settings', { tag: ONBOARDING }, async ({ page }) => {
    const locators = onboardingLocators(page);
    await openCurrentWorkspace(page);

    await clickUntil(locators.profileButton, locators.subscriptionTab);
    await locators.subscriptionTab.click();

    await expect(locators.subscriptionSection).toBeVisible();
    await expect(locators.subscriptionTier).toHaveText('Free account');
    await expect(locators.changeSubscription).toBeVisible();
  });
});
