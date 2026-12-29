/**
 * The two charts of the selected run.
 *
 * Colours are CSS variables, so the charts follow the theme without a new render.
 */

import { barX } from '@tanstack/charts/bar';
import { pie, polar, radialArc } from '@tanstack/charts/polar';
import { Chart } from '@tanstack/charts/react';
import { scaleBand } from '@tanstack/charts/scales/band';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { defineChart } from '@tanstack/charts/scene';
import { stack } from '@tanstack/charts/stack';
import { tooltip } from '@tanstack/charts/tooltip';
import { useMemo } from 'react';

import type { CreditReport, Summary } from '@/data';

const OUTCOME_FILL: Record<string, string> = {
  passed: 'var(--pass)',
  failed: 'var(--fail)',
  flaky: 'var(--flake)',
  skipped: 'var(--skip)',
};

const CREDIT_FILL: Record<string, string> = {
  spent: 'var(--primary)',
  left: 'var(--skip)',
};

/** Shows a chart in a frame with a title. */
export function ChartCard({
  title,
  hint,
  children,
}: {
  title: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-xl border border-border bg-card p-4">
      <header className="mb-3">
        <h3 className="text-sm font-semibold">{title}</h3>
        {hint ? <p className="text-xs text-muted-foreground">{hint}</p> : null}
      </header>
      {children}
    </section>
  );
}

function Empty({ children, height }: { children: React.ReactNode; height: number }) {
  return (
    <p
      className="flex items-center justify-center text-sm text-muted-foreground"
      style={{ height }}
    >
      {children}
    </p>
  );
}

/** Shows passed, failed, flaky and skipped tests as a donut. */
export function OutcomeDonut({ summary }: { summary: Summary }) {
  const slices = useMemo(
    () =>
      (['passed', 'failed', 'flaky', 'skipped'] as const)
        .map((outcome) => ({ outcome, count: summary[outcome] }))
        .filter((slice) => slice.count > 0),
    [summary]
  );

  const definition = useMemo(
    () =>
      defineChart(
        {
          marks: [
            polar({
              radiusRatio: 0.8,
              marks: [
                // `pie` already adds the gap between slices, so the arc must not add padding.
                radialArc(pie(slices, { value: 'count', gapAngle: (Math.PI / 180) * 3 }), {
                  key: 'outcome',
                  innerRadius: ({ radius }) => radius * 0.58,
                  cornerRadius: 8,
                  fill: (slice) => OUTCOME_FILL[slice.outcome] ?? OUTCOME_FILL.skipped!,
                }),
              ],
              scales: { angle: null, radius: null },
            }),
          ],
          // A donut has no axes, and it fills the card up to its edges.
          scales: { x: null, y: null },
          margin: 0,
        },
        { tooltip: { use: tooltip } }
      ),
    [slices]
  );

  if (slices.length === 0) return <Empty height={260}>This run recorded no tests.</Empty>;
  return <Chart definition={definition} height={260} ariaLabel="Outcomes for this run" />;
}

/** Shows the credits of the project as one bar, split into spent and left. */
export function CreditsBar({ credits }: { credits: CreditReport }) {
  const segments = useMemo(() => {
    const assigned = credits.assigned ?? credits.required;
    const spent = Math.max(0, credits.spent ?? 0);
    // Use the balance that the service reported if there is one. Never show a negative value.
    const left = Math.max(0, credits.remaining ?? assigned - spent);
    return [
      { label: 'Credits', segment: 'spent', value: spent },
      { label: 'Credits', segment: 'left', value: left },
    ].filter((row) => row.value > 0);
  }, [credits]);

  const definition = useMemo(
    () =>
      defineChart({
        marks: [
          barX(segments, {
            x: 'value',
            y: 'label',
            z: 'segment',
            layout: stack({ order: ['spent', 'left'] }),
            fill: (row: (typeof segments)[number]) => CREDIT_FILL[row.segment] ?? 'var(--skip)',
            radius: { end: 4 },
            maxThickness: 28,
          }),
        ],
        scales: {
          x: { scale: scaleLinear, nice: true, grid: true },
          // The card title already says "Credits", so the only row needs no label.
          y: { scale: () => scaleBand().padding(0.6), axis: false },
        },
        tooltip,
      }),
    [segments]
  );

  if (segments.length === 0) return <Empty height={120}>This run was given no credits.</Empty>;
  return <Chart definition={definition} height={120} ariaLabel="Credits spent and left" />;
}

/** Lists the colours of a chart with their meaning. */
export function Legend({ items }: { items: readonly { key: string; label: string }[] }) {
  return (
    <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
      {items.map((item) => (
        <li key={item.key} className="flex items-center gap-1.5">
          <span
            aria-hidden
            className="size-2.5 rounded-[3px]"
            style={{ background: OUTCOME_FILL[item.key] ?? CREDIT_FILL[item.key] ?? 'var(--skip)' }}
          />
          {item.label}
        </li>
      ))}
    </ul>
  );
}
