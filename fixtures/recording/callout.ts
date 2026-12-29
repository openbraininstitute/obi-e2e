/**
 * A callout: a short text beside an element, drawn into the recording.
 *
 * Playwright's screencast shows it as an HTML overlay. Its look and motion copy the morph popover
 * from beui.dev (components/motion/popover): the panel opens from the corner nearest its anchor
 * and closes the same way. Entering, holding and leaving are one CSS timeline, so each callout is
 * a single overlay.
 *
 * An arrow points at the middle of the anchor. It is a square turned 45° over the panel's edge,
 * placed beside the panel in the HTML so the panel's clip does not cut it.
 */

import type { Locator, Page } from '@playwright/test';

import { hold } from './index';

/** The side of the anchor where the panel sits. */
type Side = 'top' | 'bottom';
/** The edge of the anchor that the panel lines up with. */
type Align = 'start' | 'end';

/** Options of {@link callout}. */
export type CalloutOptions = {
  /** A heading above the text. */
  title?: string;
  /**
   * The side of the anchor where the panel sits.
   *
   * @defaultValue `'bottom'`
   */
  side?: Side;
  /**
   * The edge of the anchor that the panel lines up with. `'start'` is the left edge.
   *
   * @defaultValue `'start'`
   */
  align?: Align;
  /**
   * How long the text stays between the entrance and the exit, in milliseconds.
   *
   * @defaultValue 4000
   */
  duration?: number;
};

const SIDE_OFFSET = 14;
const RADIUS = 16;
/** Side of the arrow's square, in pixels. Turned 45°, its tip is `ARROW / √2` past the edge. */
const ARROW = 14;
const ENTER_MS = 260;
const EXIT_MS = 200;
const DEFAULT_DURATION = 4_000;
/** CSS version of Motion's `{ type: 'spring', duration: 0.26, bounce: 0 }`: no overshoot. */
const ENTER_EASE = 'cubic-bezier(0.22, 1, 0.36, 1)';
/** beui's `EASE_OUT` curve. */
const EXIT_EASE = 'cubic-bezier(0.16, 1, 0.3, 1)';

function escapeHtml(text: string): string {
  return text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

/** Returns the clip that hides `inset` percent of the panel, from the edges far from the anchor. */
function clipAt(side: Side, align: Align, inset: number): string {
  const top = side === 'top' ? inset : 0;
  const right = align === 'start' ? inset : 0;
  const bottom = side === 'bottom' ? inset : 0;
  const left = align === 'end' ? inset : 0;
  return `inset(${top}% ${right}% ${bottom}% ${left}% round ${RADIUS}px)`;
}

/**
 * Shows `text` beside `anchor`, and resolves once the callout is gone.
 *
 * The panel is positioned from the edges nearest the anchor, because its own size is unknown until
 * it shows.
 *
 * @throws If the anchor is not on the page, or the page has no viewport.
 */
export async function callout(
  page: Page,
  anchor: Locator,
  text: string,
  options: CalloutOptions = {}
): Promise<void> {
  const { title, side = 'bottom', align = 'start', duration = DEFAULT_DURATION } = options;

  const box = await anchor.boundingBox();
  if (!box)
    throw new Error(
      `The callout "${text}" has nothing to point at: its anchor is not on the page.`
    );
  const viewport = page.viewportSize();
  if (!viewport) throw new Error('A callout needs a viewport to place itself in.');

  const vertical =
    side === 'bottom'
      ? `top:${Math.round(box.y + box.height + SIDE_OFFSET)}px`
      : `bottom:${Math.round(viewport.height - box.y + SIDE_OFFSET)}px`;
  const horizontal =
    align === 'start'
      ? `left:${Math.round(box.x)}px`
      : `right:${Math.round(viewport.width - box.x - box.width)}px`;

  // Put the arrow's tip at the middle of the anchor, measured from the nearest edge of the panel,
  // but keep it away from the rounded corners.
  const arrowEdge = align === 'start' ? 'left' : 'right';
  const arrowOffset = `clamp(${RADIUS}px, ${Math.round(box.width / 2 - ARROW / 2)}px, calc(100% - ${RADIUS + ARROW}px))`;

  const total = ENTER_MS + duration + EXIT_MS;
  const enterEnd = (ENTER_MS / total) * 100;
  const exitStart = ((ENTER_MS + duration) / total) * 100;
  const fadeEnd = enterEnd * 0.15;

  const html = `<style>
@keyframes callout-clip {
  0% { clip-path: ${clipAt(side, align, 92)}; animation-timing-function: ${ENTER_EASE}; }
  ${enterEnd.toFixed(3)}%, ${exitStart.toFixed(3)}% { clip-path: ${clipAt(side, align, 0)}; animation-timing-function: ${EXIT_EASE}; }
  100% { clip-path: ${clipAt(side, align, 92)}; }
}
@keyframes callout-fade {
  0% { opacity: 0; }
  ${fadeEnd.toFixed(3)}%, ${exitStart.toFixed(3)}% { opacity: 1; }
  100% { opacity: 0; }
}
.callout {
  position: absolute; ${vertical}; ${horizontal};
  max-width: 360px;
  filter: drop-shadow(0 10px 18px rgba(0, 0, 0, 0.14));
  animation: callout-fade ${total}ms linear forwards;
}
.callout-panel {
  box-sizing: border-box;
  padding: 14px 18px;
  border: 1px solid #e2e8f0;
  border-radius: ${RADIUS}px;
  background: #ffffff;
  color: #0f172a;
  font: 15px/1.45 system-ui, -apple-system, "Segoe UI", sans-serif;
  animation: callout-clip ${total}ms linear forwards;
}
.callout-title { font-weight: 600; margin-bottom: 4px; }
.callout-text { color: #334155; }
.callout-arrow {
  position: absolute;
  ${side === 'bottom' ? 'top' : 'bottom'}: -${ARROW / 2 + 1}px;
  ${arrowEdge}: ${arrowOffset};
  width: ${ARROW}px;
  height: ${ARROW}px;
  background: #ffffff;
  border-left: 1px solid #e2e8f0;
  border-top: 1px solid #e2e8f0;
  transform: rotate(${side === 'bottom' ? 45 : 225}deg);
  z-index: 1;
}
</style>
<div class="callout"><div class="callout-arrow"></div><div class="callout-panel">${
    title ? `<div class="callout-title">${escapeHtml(title)}</div>` : ''
  }<div class="callout-text">${escapeHtml(text)}</div></div></div>`;

  const shown = await page.screencast.showOverlay(html);
  try {
    await hold(page, total);
  } finally {
    await shown.dispose();
  }
}
