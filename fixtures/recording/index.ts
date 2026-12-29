/**
 * Settings and holds for films, the recordings made from each scenario's `video-recording.ts`.
 *
 * Steps that only films take live in this folder, not in `fixtures/steps`. Specs must not import
 * from here (oxlint refuses it).
 *
 * Playwright draws the pointer itself (`video.show.actions`). Before each action it moves the
 * pointer to the target, highlights it and waits for `pace` milliseconds.
 */

import type { Page, PlaywrightWorkerOptions } from '@playwright/test';

/** A width and height, in pixels. */
export type Size = { width: number; height: number };

/** The default size of a delivered video: HD, 16:9. */
export const HD: Size = { width: 1920, height: 1080 };

/**
 * Width of the recorded page, in CSS pixels.
 *
 * The video guide (VideoRecording_Guidelines) records a 14-inch MacBook Pro at its default scale,
 * which is 1512 wide, and wants the side menu to take about a quarter of the width. The menu is
 * 336 pixels: 22% at this width, but only 17.5% at 1920.
 */
export const GUIDE_WIDTH = 1512;

/** How a scenario is filmed. */
export type Film = {
  /** How long each action is shown before it runs, in milliseconds. */
  pace: number;
};

/**
 * Parses a video size such as `1920x1080`, the format of `E2E_VIDEO_SIZE`.
 *
 * @throws If the text is not WIDTHxHEIGHT.
 */
export function parseSize(spec: string): Size {
  const match = /^(\d{3,5})x(\d{3,5})$/.exec(spec.trim());
  if (!match) throw new Error(`A video size is WIDTHxHEIGHT, such as 1920x1080, not "${spec}".`);
  return { width: Number(match[1]), height: Number(match[2]) };
}

/**
 * Returns the size of the delivered video: `E2E_VIDEO_SIZE` when set, else {@link HD}.
 *
 * All films share one size, so a storyboard cannot choose its own.
 */
export function videoSize(fromEnv = process.env.E2E_VIDEO_SIZE): Size {
  return fromEnv ? parseSize(fromEnv) : HD;
}

/**
 * Returns the size of the page to record: {@link GUIDE_WIDTH}, at the ratio of the video.
 *
 * Playwright records at this size and never scales up. `bun run test:video` scales the result to
 * the video's size. The height is even because H.264 in yuv420p requires it.
 */
export function pageSize(video: Size): Size {
  const height = Math.round((GUIDE_WIDTH * video.height) / video.width / 2) * 2;
  return { width: GUIDE_WIDTH, height };
}

/**
 * Returns the options a recording file passes to `test.use`: the viewport and the video settings.
 *
 * @example
 * ```ts
 * test.use(film({ pace: 1500 }));
 * ```
 */
export function film(options: Film): { viewport: Size; video: PlaywrightWorkerOptions['video'] } {
  const page = pageSize(videoSize());
  return {
    viewport: page,
    video: {
      mode: 'on',
      size: page,
      // Smoother than the default 25 for the pointer and the page's animations, and half the
      // encoding cost of 60.
      fps: 30,
      show: {
        actions: {
          duration: options.pace,
          // Hide Playwright's caption of each action ("Click getByRole(…)"): it is not part of
          // the app's screen.
          style: { title: 'display: none' },
        },
      },
    },
  };
}

/**
 * Keeps the current picture for `ms` milliseconds.
 *
 * Only for films, to give the viewer time. Never use it to wait for the app: this is the only
 * `waitForTimeout` allowed in the suite.
 */
export async function hold(page: Page, ms: number): Promise<void> {
  await page.waitForTimeout(ms);
}

/**
 * Shows the final picture for one pace.
 *
 * Playwright waits before each action but not after the last one, and the video ends with the test.
 * Without this, the result would barely show.
 */
export async function lastFrame(page: Page, pace: number): Promise<void> {
  await hold(page, pace);
}
