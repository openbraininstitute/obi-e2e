import type { Page } from '@playwright/test';

/** Path of the story page. */
export const STORY_PATH = '/the-real-digital-brain-story';

/** Number of chapters in the story. */
export const CHAPTERS = 14;

/** Locators of the story page. */
export function storyLocators(page: Page) {
  return {
    heading: page.getByTestId('landing-the-real-digital-brain-story-hero-heading'),
    discoverStory: page.getByTestId('landing-the-real-digital-brain-story-hero-next'),
    chapters: page.getByTestId(/^story-chapter-\d+$/),
  };
}
