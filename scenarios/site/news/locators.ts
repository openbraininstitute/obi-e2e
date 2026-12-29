import type { Page } from '@playwright/test';

/** Number of articles on the page before "Load more" is clicked. */
export const FIRST_PAGE = 10;

/** Locators of the News page. */
export function newsLocators(page: Page) {
  const cards = page.getByTestId(/^news-card-/);

  return {
    heading: page.getByTestId('landing-news-hero-heading'),
    cards,
    readMore: cards.getByRole('link', { name: /Read more about / }),
    articleTitles: cards.getByRole('heading', { level: 1 }),
    images: cards.getByRole('img'),
    loadMore: page.getByTestId('news-load-more'),
  };
}
