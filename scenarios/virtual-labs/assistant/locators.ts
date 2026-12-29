import type { Page } from '@playwright/test';

/** Returns the path of a project's home page, where the user opens the assistant. */
export function projectRoute(labId: string, projectId: string): string {
  return `/app/virtual-lab/${labId}/${projectId}`;
}

/** Locators of the assistant panel and of the button that opens it. */
export function assistant(page: Page) {
  const question = page.getByTestId('ai-chat-input');

  return {
    open: page.getByTestId('ai-assistant-open-button'),
    close: page.getByTestId('ai-assistant-close-button'),
    // The app asks before it closes the panel. This dialog has no test id.
    closeQuestion: page.getByRole('alertdialog', { name: 'Close assistant' }),
    confirmClose: page.getByTestId('ai-assistant-close-confirm'),

    heading: page.getByRole('heading', { name: 'OBI Assistant' }),
    question,
    invitation: page.getByPlaceholder('What would you like to do?'),
    send: page.getByTestId('ai-assistant-send-button'),

    newChat: page.getByTestId('ai-assistant-new-chat-button'),
    history: page.getByTestId('ai-assistant-history-button'),
  };
}

/** Returns the text of each question the assistant suggests. */
export async function suggestions(page: Page): Promise<string[]> {
  return page
    .getByTestId('ai-assistant-suggestions')
    .getByTestId('ai-assistant-suggestion')
    .allTextContents();
}
