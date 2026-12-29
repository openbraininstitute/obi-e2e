/**
 * The camera of a film: it zooms in on one part of the page.
 *
 * It stays where the last call left it, and one {@link focusOn} can follow another directly. A step
 * can only act on what is inside the frame: Playwright cannot reach an element the camera moved
 * off-screen, and fails with "outside of the viewport".
 *
 * The zoom is a CSS transform on the body, run with the Web Animations API, which a reduced-motion
 * stylesheet cannot turn off. Text stays sharp because the browser renders the page again at the
 * new scale. Playwright's pointer, its highlights and the callouts follow the scaled page.
 */

import type { Locator, Page } from '@playwright/test';

/** How close the camera gets to its subject. */
export type Framing = 'close' | 'normal' | 'wide';
/** A rectangle on the page, in CSS pixels. */
export type Box = { x: number; y: number; width: number; height: number };
/** A width and height, in CSS pixels. */
export type Size = { width: number; height: number };
/** A camera position: the page scaled by `scale` from its top-left corner, then moved by `x`, `y`. */
export type Shot = { scale: number; x: number; y: number };

/** The share of the picture that the subject fills, by framing. */
const FILL: Record<Framing, number> = { close: 0.55, normal: 0.4, wide: 0.28 };

/** Largest zoom. Above it, the pixels of the viewer's canvas and the grid's text become visible. */
const MAX_SCALE = 2.4;

/** Smallest zoom. A smaller move is hard to notice. Wide subjects, such as table rows, use it. */
const MIN_SCALE = 1.15;

const MOVE_MS = 900;
const RETURN_MS = 700;
/** Maximum time for a smooth scroll to stop, in milliseconds. */
const SCROLL_SETTLES_WITHIN = 1_500;
/** Cubic ease in and out: slow at both ends. */
const EASE = 'cubic-bezier(0.65, 0, 0.35, 1)';

/** The camera position that shows the page without zoom. */
export const WHOLE_SCREEN: Shot = { scale: 1, x: 0, y: 0 };

/** Returns the smallest box that contains every given box. */
export function union(boxes: Box[]): Box {
  const left = Math.min(...boxes.map((b) => b.x));
  const top = Math.min(...boxes.map((b) => b.y));
  const right = Math.max(...boxes.map((b) => b.x + b.width));
  const bottom = Math.max(...boxes.map((b) => b.y + b.height));
  return { x: left, y: top, width: right - left, height: bottom - top };
}

function clamp(value: number, low: number, high: number): number {
  return Math.min(high, Math.max(low, value));
}

/**
 * Returns the camera position that frames `subject`.
 *
 * The subject fills its share of the picture and is centred, but the frame never goes past the
 * edges of the page, where the picture would be blank.
 */
export function shotFor(subject: Box, viewport: Size, framing: Framing): Shot {
  const fill = FILL[framing];
  const fits = Math.min(
    (viewport.width * fill) / subject.width,
    (viewport.height * fill) / subject.height
  );
  const scale = clamp(fits, MIN_SCALE, MAX_SCALE);
  const centreX = subject.x + subject.width / 2;
  const centreY = subject.y + subject.height / 2;
  return {
    scale,
    x: clamp(viewport.width / 2 - centreX * scale, viewport.width * (1 - scale), 0),
    y: clamp(viewport.height / 2 - centreY * scale, viewport.height * (1 - scale), 0),
  };
}

/** Converts a box measured under `shot` back to the coordinates of the unscaled page. */
export function unscaled(box: Box, shot: Shot): Box {
  return {
    x: (box.x - shot.x) / shot.scale,
    y: (box.y - shot.y) / shot.scale,
    width: box.width / shot.scale,
    height: box.height / shot.scale,
  };
}

/** Returns the current camera position. It is stored on the body, so a new document resets it. */
async function currentShot(page: Page): Promise<Shot> {
  return page.evaluate((whole) => {
    const kept = document.body.dataset.camera;
    return kept ? (JSON.parse(kept) as typeof whole) : whole;
  }, WHOLE_SCREEN);
}

/** Moves the camera to `shot` in `ms` milliseconds, and resolves once it stops. */
async function moveTo(page: Page, shot: Shot, ms: number): Promise<void> {
  await page.evaluate(
    async ({ shot: target, ms: duration, ease, whole }) => {
      const body = document.body;
      // oxlint-disable-next-line unicorn/consistent-function-scoping -- runs in the page, which sees nothing outside this function
      const transformOf = (s: typeof target) => `translate(${s.x}px, ${s.y}px) scale(${s.scale})`;
      const from = body.dataset.camera ? (JSON.parse(body.dataset.camera) as typeof target) : whole;
      body.style.transformOrigin = '0 0';
      body.style.willChange = 'transform';
      // The scaled page is larger than the window. Hide the overflow so nothing can scroll it.
      document.documentElement.style.overflow = 'hidden';
      const move = body.animate(
        [{ transform: transformOf(from) }, { transform: transformOf(target) }],
        {
          duration,
          easing: ease,
          fill: 'forwards',
        }
      );
      await move.finished;
      move.commitStyles();
      move.cancel();
      body.style.willChange = '';
      if (target.scale === 1) {
        body.style.transform = '';
        document.documentElement.style.overflow = '';
        delete body.dataset.camera;
      } else {
        body.dataset.camera = JSON.stringify(target);
      }
    },
    { shot, ms, ease: EASE, whole: WHOLE_SCREEN }
  );
}

/**
 * Scrolls `target` smoothly into view inside its scrolling container, and waits until it stops.
 *
 * The window itself stays where it was, because scrolling it would move the zoomed page out of the
 * frame.
 */
export async function scrollTo(page: Page, target: Locator): Promise<void> {
  await target.evaluate(
    (element, settlesWithin) =>
      new Promise<void>((resolve) => {
        const windowX = window.scrollX;
        const windowY = window.scrollY;
        element.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'center' });
        const start = performance.now();
        let last = element.getBoundingClientRect();
        let still = 0;
        const tick = () => {
          window.scrollTo(windowX, windowY);
          const now = element.getBoundingClientRect();
          still = now.top === last.top && now.left === last.left ? still + 1 : 0;
          last = now;
          // Five frames without movement: a smooth scroll pauses for one frame at most.
          if (still >= 5 || performance.now() - start > settlesWithin) resolve();
          else requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      }),
    SCROLL_SETTLES_WITHIN
  );
}

/**
 * Zooms in on one element, or on several framed together, and resolves once the camera stops.
 *
 * It scrolls each element into view first.
 *
 * @throws If an element is not on the page, or the page has no viewport.
 */
export async function focusOn(
  page: Page,
  subject: Locator | Locator[],
  options: { framing?: Framing } = {}
): Promise<void> {
  const viewport = page.viewportSize();
  if (!viewport) throw new Error('The camera needs a viewport to frame.');

  const shot = await currentShot(page);
  const boxes: Box[] = [];
  for (const target of Array.isArray(subject) ? subject : [subject]) {
    await scrollTo(page, target);
    const box = await target.boundingBox();
    if (!box) throw new Error(`The camera has nothing to focus on: ${target} is not on the page.`);
    boxes.push(unscaled(box, shot));
  }

  await moveTo(page, shotFor(union(boxes), viewport, options.framing ?? 'normal'), MOVE_MS);
}

/** Zooms out to the whole screen, and resolves once the camera stops. */
export async function pullBack(page: Page): Promise<void> {
  await moveTo(page, WHOLE_SCREEN, RETURN_MS);
}
