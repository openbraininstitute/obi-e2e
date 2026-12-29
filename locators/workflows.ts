/** Locators of the workflows hub, the workspace navigation and the step that picks an entity. */

import type { Locator, Page } from '@playwright/test';

import { type Scope, scopeControl } from './helpers';

/** Returns the low-credits notice and its button. */
export function lowCredits(page: Page) {
  const marked = page.getByTestId('low-credits-notice');
  const notice = marked.or(
    page
      .getByRole('alert')
      .filter({ hasText: /credit/i })
      .filter({ hasNot: marked })
  );

  return {
    notice,
    action: notice.getByTestId('low-credits-action').or(notice.getByRole('button')),
  };
}

/** Returns the links of the workspace navigation. */
export function workspaceNav(page: Page) {
  return {
    workflows: page.getByRole('link', { name: /^Workflows/ }),
    data: page.getByRole('link', { name: /^Data/ }),
    notebooks: page.getByRole('link', { name: /^Notebooks/ }),
  };
}

function categoryLabel(activity: string): string {
  return activity === 'process' ? 'Process data' : activity;
}

/** Returns the locators of the workflows hub: its categories and the workflow cards. */
export function workflowsHub(page: Page) {
  return {
    categoryMenu: page.getByTestId('workflow-category-menu'),

    category: (activity: string): Locator =>
      page.getByTestId('workflow-category-menu').getByRole('button', {
        name: new RegExp(`^${categoryLabel(activity)}\\b`, 'i'),
      }),

    typeMenu: (activity: string): Locator => page.getByTestId(`workflow-types-menu-${activity}`),

    // Use the campaign type, not the label: labels change, and two cards read "Single neuron".
    type: (type: string): Locator => page.getByTestId(`workflow-type-${type}`),
  };
}

/** Returns the locators of the step that picks the entities a workflow works from. */
export function workflowBrowse(page: Page) {
  return {
    scope: (name: Scope) => scopeControl(page, name),

    // A prerequisite is a card, drawn as a radio or a button depending on the workflow.
    prerequisite: (name: string): Locator =>
      page.getByRole('radio').or(page.getByRole('button')).filter({ hasText: name }).first(),

    // The role fallbacks are for deployments without the test id. "Use model" is a button while
    // disabled and a link while enabled.
    useModel: page
      .getByTestId('workflow-use-model')
      .or(page.getByRole('button', { name: 'Use model' }))
      .or(page.getByRole('link', { name: 'Use model' })),

    useSelection: page.getByTestId('workflow-browse-use-selection').getByRole('button', {
      name: /^Use selection/,
    }),
  };
}
