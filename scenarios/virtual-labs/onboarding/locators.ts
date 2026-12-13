import { by } from '@locators/helpers';
import type { Page } from '@playwright/test';

export function onboardingLocators(page: Page) {
  return {
    virtualLabsLink: by.testId(page, 'virtual-labs-link'),
    profileButton: by.testId(page, 'user-profile-button'),
    // The first-run wizard carries no test ids yet. Its country field is the
    // page's only combobox, and no label points at it, so the role has to do.
    country: page.getByRole('combobox'),
    // The dropdown's `option` role sits on a hidden node kept for screen
    // readers; the row a person clicks is a plain div that carries the title
    // and `aria-selected`. The chosen country shows under the same title, with
    // neither, so the attribute keeps the two apart.
    countryOption: (name: string) =>
      page.getByTitle(name, { exact: true }).and(page.locator('[aria-selected]')),
    affiliation: page.getByRole('textbox', { name: /^Affiliation/ }),
    createVirtualLab: page.getByRole('button', { name: 'Create virtual lab' }),
    goToProject: page.getByRole('button', { name: 'Go to project' }),
    currentVirtualLab: by.testId(page, 'current-virtual-lab-name'),
    // The visible one: a page left behind stays mounted, hidden, with its own
    // header (Next.js Cache Components, core-web-app #2226).
    currentProject: by.testId(page, 'current-project-name').filter({ visible: true }),
    projectItem: by.testId(page, 'project-item-selector'),
    addProject: by.testId(page, 'add-project-btn'),
    modalShell: by.testId(page, 'workspace-manager-modal-shell'),
    modalClose: by.testId(page, 'workspace-manager-modal-close'),
    projectName: by.testId(page, 'project-creation-name'),
    projectDescription: by.testId(page, 'project-creation-description'),
    createProject: by.testId(page, 'create-project-btn'),
    projectCredits: by.testId(page, 'project-credits'),
    buyCredits: by.testId(page, 'buy-credits-btn'),
    purchaseCredits: by.testId(page, 'purchase-credits-btn'),
    creditVerificationDialog: by.testId(page, 'request-code-form'),
    creditVerificationHeading: by.testId(page, 'credit-verification-heading'),
    purchaseEmail: by.testId(page, 'purchase-email'),
    sendVerificationEmail: by.testId(page, 'send-verification-email-btn'),
    addProjectMember: by.testId(page, 'add-member-btn'),
    projectInviteEmail: by.testId(page, 'project-invite-email'),
    projectInviteRole: by.testId(page, 'project-invite-role'),
    projectInviteHeading: by.testId(page, 'project-invite-heading'),
    addProjectMemberField: by.testId(page, 'project-invite-add-btn'),
    sendProjectInvite: by.testId(page, 'project-invite-send-btn'),
    labMembersTab: by.testId(page, 'workspace-manager-tab-members'),
    teamMembers: by.testId(page, 'team-members-container'),
    addAdministrator: by.testId(page, 'add-administrator-btn'),
    labAdminInviteEmail: by.testId(page, 'virtual-lab-admin-invite-email'),
    addLabAdministratorField: by.testId(page, 'virtual-lab-admin-invite-add-btn'),
    sendLabAdministratorInvite: by.testId(page, 'virtual-lab-admin-invite-send-btn'),
    subscriptionTab: by.testId(page, 'workspace-manager-tab-subscription'),
    subscriptionSection: by.testId(page, 'workspace-manager-account-subscription-section'),
    subscriptionTier: by.testId(page, 'subscription-current-tier'),
    changeSubscription: by.testId(page, 'change-subscription-btn'),
  };
}
