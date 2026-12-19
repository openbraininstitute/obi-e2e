#!/usr/bin/env bun

/**
 * Posts the run result to Microsoft Teams as an Adaptive Card.
 * It reads the summary.json that summarize-results.ts writes.
 *
 * Usage: MS_TEAMS_WEBHOOK_URI=... bun scripts/ci/teams-card.ts test-results/summary.json
 *        MS_TEAMS_WEBHOOK_URI=... bun scripts/ci/teams-card.ts --start
 *        MS_TEAMS_WEBHOOK_URI=... bun scripts/ci/teams-card.ts --stopped
 *
 * `--start` announces the thread at job start, before any suite has a result.
 * `--stopped` says why a run was cancelled on purpose: the build under test
 * changed, or a newer push to main replaced it. It reads the reason from
 * E2E_STOPPED_WHY, the new build from E2E_STOPPED_TO and the run that replaced
 * it, if any, from E2E_REPLACED_BY.
 */

/** Loads the .env files. The webhook URL lives in the deployment's local one. */
import '@fixtures/run/env';
import type { CreditReport } from '@fixtures/run/credit-report';

import {
  creditNotice,
  detectTrigger,
  featureStatus,
  formatDuration,
  runUrl as workflowRunUrl,
  testId,
  type Failure,
  type ServiceSummary,
  type Summary,
} from './summarize-results';

export type TextColor = 'Default' | 'Dark' | 'Light' | 'Accent' | 'Good' | 'Warning' | 'Attention';
export type ContainerStyle = 'default' | 'emphasis' | 'good' | 'attention' | 'warning' | 'accent';
export type BadgeStyle =
  | 'Default'
  | 'Subtle'
  | 'Informative'
  | 'Accent'
  | 'Good'
  | 'Attention'
  | 'Warning';

/** The card widths an element applies to. Teams picks one from the surface. */
type TargetWidth =
  | 'VeryNarrow'
  | 'Narrow'
  | 'Standard'
  | 'Wide'
  | `atLeast:${'VeryNarrow' | 'Narrow' | 'Standard' | 'Wide'}`
  | `atMost:${'VeryNarrow' | 'Narrow' | 'Standard' | 'Wide'}`;

const TITLE = 'Open Brain Institute Platform e2e';

const STATUS: Record<
  ServiceSummary['status'] | ReturnType<typeof featureStatus>,
  { label: string; color: TextColor; style: ContainerStyle }
> = {
  healthy: { label: '● Healthy', color: 'Good', style: 'good' },
  down: { label: '● Down', color: 'Attention', style: 'attention' },
  skipped: { label: '● Skipped', color: 'Default', style: 'emphasis' },
  passed: { label: '● Passed', color: 'Good', style: 'good' },
  failed: { label: '● Failed', color: 'Attention', style: 'attention' },
  flaky: { label: '● Flaky', color: 'Warning', style: 'warning' },
};

const OUTCOME: Record<ReturnType<typeof featureStatus>, { label: string; style: BadgeStyle }> = {
  passed: { label: 'Passed', style: 'Good' },
  failed: { label: 'Failed', style: 'Attention' },
  flaky: { label: 'Flaky', style: 'Warning' },
  skipped: { label: 'Skipped', style: 'Subtle' },
};

export function text(
  value: string,
  options: {
    size?: 'Small' | 'Default' | 'Medium' | 'Large';
    weight?: 'Lighter' | 'Default' | 'Bolder';
    color?: TextColor;
    subtle?: boolean;
    spacing?: 'None' | 'Small' | 'Default' | 'Medium';
    targetWidth?: TargetWidth;
  } = {}
) {
  return {
    type: 'TextBlock',
    text: value,
    wrap: true,
    spacing: options.spacing ?? 'None',
    size: options.size,
    weight: options.weight,
    color: options.color,
    isSubtle: options.subtle,
    targetWidth: options.targetWidth,
  };
}

/** A chip. Badge is Teams-only, so each one carries a text fallback. */
export function badge(
  value: string,
  options: { style?: BadgeStyle; appearance?: 'Filled' | 'Tint'; tooltip?: string } = {}
) {
  return {
    type: 'Badge',
    text: value,
    style: options.style ?? 'Default',
    appearance: options.appearance ?? 'Tint',
    shape: 'Rounded',
    tooltip: options.tooltip,
    fallback: text(value, { size: 'Small', subtle: true }),
  };
}

export function panel(
  items: unknown[],
  options: { area?: string; spacing?: 'None' | 'Small' | 'Default' | 'Medium' } = {}
) {
  return {
    type: 'Container',
    showBorder: true,
    roundedCorners: true,
    verticalContentAlignment: 'Center',
    spacing: options.spacing,
    'grid.area': options.area,
    items,
  };
}

export function cell(
  value: string,
  options: {
    weight?: 'Bolder';
    color?: TextColor;
    subtle?: boolean;
    style?: ContainerStyle;
    note?: string;
    selectAction?: unknown;
  } = {}
) {
  return {
    type: 'TableCell',
    style: options.style,
    verticalContentAlignment: 'Center',
    selectAction: options.selectAction,
    items: [
      text(value, { weight: options.weight, color: options.color, subtle: options.subtle }),
      ...(options.note ? [text(options.note, { size: 'Small', subtle: true })] : []),
    ],
  };
}

function headerCell(value: string) {
  return cell(value, { weight: 'Bolder', subtle: true });
}

function statusCell(kind: keyof typeof STATUS) {
  const status = STATUS[kind];
  return cell(status.label, { weight: 'Bolder', color: status.color, style: status.style });
}

export function headerRow(labels: string[]) {
  return { type: 'TableRow', style: 'emphasis', cells: labels.map(headerCell) };
}

export function table(
  columns: number[],
  rows: unknown[],
  options: { id?: string; isVisible?: boolean; firstRowAsHeader?: boolean } = {}
) {
  return {
    type: 'Table',
    firstRowAsHeader: options.firstRowAsHeader ?? true,
    showGridLines: true,
    gridStyle: 'emphasis',
    verticalCellContentAlignment: 'Center',
    columns: columns.map((width) => ({ width })),
    rows,
    id: options.id,
    isVisible: options.isVisible,
    spacing: 'None',
  };
}

export function fact(title: string, value: string) {
  return { title, value };
}

/** A small label with tags flowing after it: what a fact looks like when its value is a badge. */
export function labelledRow(label: string, items: unknown[]) {
  return {
    type: 'Container',
    spacing: 'Small',
    layouts: [
      {
        type: 'Layout.Flow',
        horizontalItemsAlignment: 'Left',
        columnSpacing: 'Small',
        rowSpacing: 'Small',
      },
    ],
    items: [text(label, { subtle: true, size: 'Small' }), ...items],
  };
}

function clamp(value: string, max: number): string {
  return value.length <= max ? value : `${value.slice(0, max - 1)}…`;
}

const MAX = {
  serviceLabel: 60,
  serviceVersion: 40,
  problem: 140,
  failureTitle: 160,
  failureError: 200,
  failureCause: 240,
  filePath: 120,
} as const;

/** The run this one is compared with, read back from the report site. */
export type Previous = { run: string; ids: ReadonlySet<string> };

/**
 * A failure that is the deployment's, not the app's: a service that did not
 * answer or answered 5xx, a redeploy during the test, a crashed tab. A task
 * that failed is left out on purpose: that is the platform's own code failing.
 */
const BACKEND =
  /did not answer|had not answered|answered 5\d\d|redeployed|crashed|net::ERR_|ChunkLoadError|still waiting on the backend/;

function isBackend(failure: Failure): boolean {
  return BACKEND.test(`${failure.cause ?? ''} ${failure.error}`);
}

export type GroupKey = 'new' | 'failed' | 'known' | 'backend' | 'flaky';

/** In the order a reader acts on them: what broke now first, what can wait last. */
const GROUPS: Record<GroupKey, { title: string; color: TextColor }> = {
  new: { title: '🔴 New since the last run', color: 'Attention' },
  failed: { title: '🔴 Failed', color: 'Attention' },
  known: { title: '🟠 Already failing in the last run', color: 'Warning' },
  backend: { title: '⚪ Backend or environment', color: 'Default' },
  flaky: { title: '🟡 Flaky: passed on a retry', color: 'Warning' },
};

/**
 * Sorts failures by what they ask of the reader. With no earlier run to compare
 * with, the app's failures are one "Failed" group rather than guessed as new.
 */
export function groupFailures(failures: Failure[], previous?: Previous): Map<GroupKey, Failure[]> {
  const groups = new Map((Object.keys(GROUPS) as GroupKey[]).map((key) => [key, [] as Failure[]]));

  for (const failure of failures) {
    const key: GroupKey = failure.flaky
      ? 'flaky'
      : isBackend(failure)
        ? 'backend'
        : previous === undefined
          ? 'failed'
          : previous.ids.has(testId(failure))
            ? 'known'
            : 'new';
    groups.get(key)?.push(failure);
  }

  return groups;
}

/** One error with one cause in many tests: numbers and ids folded out so they match. */
function errorSignature(failure: Failure): string {
  return `${failure.error}\n${failure.cause ?? ''}`
    .replace(/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/gi, '<id>')
    .replace(/\d+(\.\d+)?/g, '#');
}

/** One bordered block per group; inside it, one line per distinct error, then its tests. */
function groupBlocks(failures: Failure[], previous: Previous | undefined, withTests: boolean) {
  const blocks: unknown[] = [];

  for (const [key, members] of groupFailures(failures, previous)) {
    if (members.length === 0) continue;

    const bySignature = new Map<string, Failure[]>();
    for (const failure of members) {
      const signature = errorSignature(failure);
      const same = bySignature.get(signature);
      if (same) same.push(failure);
      else bySignature.set(signature, [failure]);
    }

    const lines: unknown[] = [];
    for (const same of bySignature.values()) {
      const [first] = same as [Failure, ...Failure[]];
      lines.push(
        text(
          `${same.length > 1 ? `${same.length}× ` : ''}${clamp(first.error, MAX.failureError)}`,
          {
            size: 'Small',
            weight: 'Bolder',
            spacing: 'Small',
          }
        )
      );
      // The backend's account: the test's own error names only what it waited for.
      if (first.cause) {
        lines.push(
          text(`Likely cause: ${clamp(first.cause, MAX.failureCause)}`, {
            size: 'Small',
            color: 'Warning',
          })
        );
      }
      if (!withTests) continue;
      for (const failure of same) {
        lines.push(
          text(
            // The title's trail starts with the spec file, which the line names anyway.
            `✗ ${clamp(failure.title.replace(`${failure.file} › `, ''), MAX.failureTitle)} · ${clamp(failure.file, MAX.filePath)}:${failure.line}`,
            { size: 'Small', subtle: true }
          )
        );
      }
    }

    blocks.push(
      panel(
        [
          text(`${GROUPS[key].title} · ${members.length}`, {
            weight: 'Bolder',
            color: GROUPS[key].color,
          }),
          ...lines,
        ],
        { spacing: 'Small' }
      )
    );
  }

  return blocks;
}

/**
 * The failures of the newest run of this environment and suite that the report
 * site has, as ids. Best effort: no site, no such run, or no answer within five
 * seconds leaves the card without a comparison, never without a card.
 */
export async function previousRun(
  env: NodeJS.ProcessEnv = process.env
): Promise<Previous | undefined> {
  const site = env.E2E_PAGES_URL?.replace(/\/+$/, '');
  const environment = env.E2E_ENVIRONMENT;
  if (!site || !environment) return undefined;
  const suite = env.E2E_SUITE?.toLowerCase() === 'slow' ? '/slow' : '';

  const get = async (path: string): Promise<unknown> => {
    const response = await fetch(`${site}/${path}`, { signal: AbortSignal.timeout(5_000) });
    return response.ok ? response.json() : undefined;
  };

  try {
    const runs = ((await get('runs.json')) ?? []) as string[];
    // This run is not published yet, so the newest folder is the one before it.
    // A folder without this suite (a regular-only run, for the slow suite) is skipped.
    for (const run of runs.filter((name) => name.endsWith(`-${environment}`)).slice(0, 3)) {
      const summary = (await get(`runs/${run}${suite}/summary.json`)) as Summary | undefined;
      if (!summary || summary.noResults) continue;
      // A re-run publishes into its first attempt's folder: that is this run, not the last one.
      if (summary.runUrl && summary.runUrl === workflowRunUrl(env)) continue;
      // Summaries written before `failedIds` carry only the capped list. A list
      // that was cut would call the rest new, so then there is no comparison.
      if (!summary.failedIds && summary.totalFailures > summary.failures.length) return undefined;
      const ids = summary.failedIds ?? summary.failures.filter((f) => !f.flaky).map(testId);
      return { run, ids: new Set(ids) };
    }
  } catch (error) {
    console.error(`No earlier run to compare with: ${String(error)}`);
  }
  return undefined;
}

/** What the run was given back to the lab, and what is left stuck in its project. */
function creditSplit(credits: CreditReport | undefined) {
  if (!credits || credits.assigned === undefined || credits.remaining === undefined) return null;
  const returned = credits.returned ?? (credits.reversed === 'ok' ? credits.remaining : 0);
  return {
    spent: credits.spent ?? credits.assigned - credits.remaining,
    returned,
    stranded: Math.round((credits.remaining - returned) * 100) / 100,
  };
}

function creditChart(credits: CreditReport | undefined): unknown | null {
  const split = creditSplit(credits);
  if (!credits || !split) return null;
  const { spent, returned, stranded } = split;

  return {
    type: 'Chart.HorizontalBar.Stacked',
    title: `Credits · ${credits.assigned} assigned`,
    fallback: 'drop',
    spacing: 'Small',
    data: [
      {
        title: 'This run',
        data: [
          { legend: 'Spent', value: spent, color: 'neutral' },
          { legend: 'Returned to the lab', value: returned, color: 'good' },
          { legend: 'Stranded', value: stranded, color: 'attention' },
        ],
      },
    ],
  };
}

export type Mention = { name: string; id: string };

export function parseMentions(raw = process.env.TEAMS_ALERT_MENTIONS): Mention[] {
  if (!raw?.trim()) return [];

  return raw
    .split(',')
    .map((entry) => /^\s*(?<name>[^<]+?)\s*<\s*(?<id>[^>]+?)\s*>\s*$/u.exec(entry))
    .flatMap((match) =>
      match?.groups?.name && match.groups.id
        ? [{ name: match.groups.name, id: match.groups.id }]
        : []
    );
}

function mentionBlock(mentions: Mention[]): { text: string; entities: unknown[] } {
  return {
    text: mentions.map((person) => `<at>${person.name}</at>`).join(' '),
    entities: mentions.map((person) => ({
      type: 'mention',
      text: `<at>${person.name}</at>`,
      mentioned: { id: person.id, name: person.name },
    })),
  };
}

function message(body: unknown[], runUrl: string, extraActions: unknown[] = []) {
  return {
    type: 'message',
    attachments: [
      {
        contentType: 'application/vnd.microsoft.card.adaptive',
        content: {
          $schema: 'http://adaptivecards.io/schemas/adaptive-card.json',
          type: 'AdaptiveCard',
          version: '1.5',
          msteams: { width: 'Full' },
          body,
          actions: [
            ...(runUrl
              ? [{ type: 'Action.OpenUrl', title: 'Open run and report', url: runUrl }]
              : []),
            ...extraActions,
          ],
        },
      },
    ],
  };
}

export type Post = { label: string; message: ReturnType<typeof message>; bytes: number };

function rootPost(summary: Summary, previous?: Previous): Post {
  const { card, bytes } = buildCardWithinLimit(summary, previous);
  return { label: 'summary', message: card, bytes };
}

/**
 * One card per run: the counts, and the tests that failed.
 *
 * It used to carry a table of every feature, threaded as one post per section.
 * That is what the full report is for: the tables pushed the payload past what
 * the flow accepts, and the channel then showed nothing at all. Teams gets the
 * verdict; the run and the report are one click away.
 */
export function buildPosts(summary: Summary, previous?: Previous): Post[] {
  return [rootPost(summary, previous)];
}

/**
 * The flow replaces the eleven characters `,"{{BADGES}}"` — the comma with it —
 * by the suite badges it has collected so far, so the array stays valid while
 * empty. That only works on a plainly stringified card: never pretty-print the
 * parent.
 *
 * The flow stores this card the first time it sees a thread and rebuilds that
 * copy on every later call, so the facts above the badges are whatever the run
 * that opened the thread knew. Nothing a later suite sends can rewrite them.
 */
export const BADGE_TOKEN = '{{BADGES}}';

/** The one message both suites report under. Built here, spliced by the flow. */
export function buildParentCard(env: NodeJS.ProcessEnv = process.env) {
  const release = env.E2E_RELEASE?.trim();
  const releaseUrl = env.E2E_RELEASE_URL?.trim();
  // The commit under test lives in core-web-app, and only a release dispatch
  // carries it. The sha of this repository is a different thing and is named so.
  const releaseCommit = env.E2E_RELEASE_COMMIT?.trim();
  // The result call rebuilds this card to update the parent message, hours after
  // the announce did. Taking the clock now would move "Started" to whenever the
  // last suite finished, so the workflows stamp it once beside the thread key.
  const started =
    env.E2E_STARTED?.trim() || `${new Date().toISOString().slice(0, 16).replace('T', ' ')} UTC`;
  const trigger = detectTrigger(env.E2E_EVENT || env.GITHUB_EVENT_NAME, release);
  const environment = env.E2E_ENVIRONMENT || 'unknown';

  const body = [
    {
      type: 'Container',
      style: 'emphasis',
      roundedCorners: true,
      items: [
        text(TITLE, { size: 'Large', weight: 'Bolder' }),
        {
          type: 'Container',
          spacing: 'Small',
          layouts: [
            {
              type: 'Layout.Flow',
              horizontalItemsAlignment: 'Left',
              columnSpacing: 'Small',
              rowSpacing: 'Small',
            },
          ],
          items: [
            badge(environment, { style: 'Accent', tooltip: 'Deployment under test' }),
            badge(trigger, { style: 'Subtle', tooltip: 'What started the run' }),
          ],
        },
      ],
    },
    panel(
      [
        {
          type: 'FactSet',
          facts: [
            fact('Run', env.TEAMS_THREAD_KEY ?? ''),
            fact('Trigger', trigger),
            ...(release ? [fact('Release', release)] : []),
            // Seven characters, like the seed half of the thread key.
            ...(releaseCommit ? [fact('Commit', releaseCommit.slice(0, 7))] : []),
            fact('e2e-commit', (env.E2E_COMMIT || env.GITHUB_SHA || '').slice(0, 7) || 'n/a'),
            // The build the run started on. A build that changes under the run stops it.
            ...(env.E2E_APP_VERSION?.trim() ? [fact('Build', env.E2E_APP_VERSION.trim())] : []),
            fact('Suites', env.E2E_SUITES || '—'),
            fact('Started', started),
          ],
        },
        // A fact's value is text only, and the deployment reads as a tag, the
        // way the header and the Finished row show it.
        labelledRow('Environment', [
          badge(environment, { style: 'Accent', tooltip: 'Deployment under test' }),
        ]),
      ],
      { spacing: 'Medium' }
    ),
    panel(
      // The label is what keeps the array non-empty before any suite has
      // reported, so the token can carry its own leading comma.
      [labelledRow('Finished', [BADGE_TOKEN])],
      { spacing: 'Medium' }
    ),
  ];

  return message(
    body,
    workflowRunUrl(env),
    releaseUrl ? [{ type: 'Action.OpenUrl', title: 'Open the release', url: releaseUrl }] : []
  ).attachments[0]?.content;
}

/**
 * What a suite's badge says after its name: how many failures are new.
 *
 * The parent card is stored by the flow and only its badges change later, so
 * the badge is where the thread's verdict can be read without opening it.
 */
export function badgeVerdict(summary: Summary, previous?: Previous): string {
  if (summary.noResults) return 'no results';
  if (summary.failed > 0) {
    const ids = summary.failedIds;
    if (!previous || !ids) return `${summary.failed} failed`;
    // The card's ⚪ group, not the app's: counted apart, as the card shows them.
    // Only listed failures carry a cause, so one past the section cap counts as the app's.
    const backend = new Set(summary.failures.filter((f) => !f.flaky && isBackend(f)).map(testId));
    const app = ids.filter((id) => !backend.has(id));
    const fresh = app.filter((id) => !previous.ids.has(id)).length;
    const parts = [
      [fresh, 'new'],
      [app.length - fresh, 'known'],
      [ids.length - app.length, 'backend'],
    ] as const;
    return parts
      .filter(([count]) => count > 0)
      .map(([count, word]) => `${count} ${word}`)
      .join(' · ');
  }
  return summary.flaky > 0 ? `${summary.flaky} flaky` : 'passed';
}

/**
 * One suite's verdict, as the single badge the flow appends to the parent.
 *
 * The label says which suite and what it found; the counts are in its tooltip
 * and, grouped, in the card replying underneath it.
 */
export function buildBadge(summary: Summary, suiteName: string, previous?: Previous): string {
  // A run that wrote no report has not passed; it has not reported.
  const verdict = summary.noResults
    ? 'No results'
    : [
        `${summary.passed} passed`,
        `${summary.failed} failed`,
        ...(summary.flaky > 0 ? [`${summary.flaky} flaky`] : []),
      ].join(' · ');

  const style: BadgeStyle = summary.noResults
    ? 'Warning'
    : summary.failed > 0
      ? 'Attention'
      : summary.flaky > 0
        ? 'Warning'
        : 'Good';

  return JSON.stringify(
    badge(`${suiteName} · ${badgeVerdict(summary, previous)}`, {
      style,
      appearance: 'Filled',
      tooltip: `${verdict} · ${formatDuration(summary.durationMs)}`,
    })
  );
}

/**
 * One shape for both calls. Announcing passes no summary: there is no verdict
 * yet, and the empty `cards` leaves the flow's loop with nothing to post.
 */
export function buildThreadPayload(
  summary: Summary | null,
  env: NodeJS.ProcessEnv = process.env,
  previous?: Previous
) {
  return {
    key: env.TEAMS_THREAD_KEY ?? '',
    parent: JSON.stringify(buildParentCard(env)),
    badge: summary ? buildBadge(summary, env.E2E_SUITE || 'Results', previous) : '',
    cards: summary
      ? buildPosts(summary, previous).map((item) => item.message.attachments[0]?.content)
      : [],
  };
}

/**
 * What a run posts in its thread when it was cancelled on purpose: a grey
 * badge on the parent, and one card saying why, with the run that replaced it.
 * Either the build under it changed (which build it started on, which one
 * replaced it), or a newer push to this repository's main replaced it.
 */
export function buildStoppedPayload(
  to: string,
  replacedBy: string,
  env: NodeJS.ProcessEnv = process.env
) {
  const environment = env.E2E_ENVIRONMENT || 'The deployment';
  const from = env.E2E_APP_VERSION?.trim() || 'one build';
  const pushed = env.E2E_STOPPED_WHY === 'pushed';
  const title = pushed
    ? 'Stopped: replaced by a newer push to obi-e2e main'
    : env.E2E_ENVIRONMENT === 'preview'
      ? 'Stopped: replaced by a newer main'
      : `Stopped: ${environment} moved to a new build`;

  const why = pushed
    ? 'A newer merge to obi-e2e main started a run of its own. Only the newest run of main keeps going.'
    : `This run started on ${from}. ${environment} now serves ${to}, so the rest of ` +
      'its results would describe a build that is gone.';
  const next = replacedBy
    ? pushed
      ? 'That run reports in a thread of its own.'
      : 'The new build is tested in a thread of its own.'
    : 'No run was started for the new build. Start one by hand to test it.';

  const body = [
    text(title, { size: 'Medium', weight: 'Bolder' }),
    text(why, { spacing: 'Small' }),
    text(next, { spacing: 'Small' }),
  ];

  return {
    key: env.TEAMS_THREAD_KEY ?? '',
    parent: JSON.stringify(buildParentCard(env)),
    badge: JSON.stringify(
      badge(env.E2E_SUITE || 'Results', { style: 'Subtle', appearance: 'Filled', tooltip: title })
    ),
    cards: [
      message(
        body,
        workflowRunUrl(env),
        replacedBy ? [{ type: 'Action.OpenUrl', title: 'Open the new run', url: replacedBy }] : []
      ).attachments[0]?.content,
    ],
  };
}

export function buildCardWithinLimit(
  summary: Summary,
  previous?: Previous
): {
  card: ReturnType<typeof buildCard>;
  detail: Detail;
  bytes: number;
} {
  let last = {
    card: buildCard(summary, 'full', undefined, previous),
    detail: 'full' as Detail,
    bytes: 0,
  };

  for (const detail of ['full', 'sections', 'summary'] as const) {
    const card = buildCard(summary, detail, undefined, previous);
    const bytes = JSON.stringify(card).length;
    last = { card, detail, bytes };
    if (bytes <= TEAMS_PAYLOAD_LIMIT) return last;
  }

  return last;
}

export const TEAMS_PAYLOAD_LIMIT = 25_000;

/**
 * What a card gives up, in order, to fit.
 *
 * `sections` drops the line of service versions; `summary` also drops the tests
 * named under each error, leaving the groups and their errors. The run's own
 * counts never go.
 */
export type Detail = 'full' | 'sections' | 'summary';

/**
 * One suite's reply in the thread: what it found, grouped by what to do next.
 *
 * Everything the parent already says (deployment, build, trigger, commit) stays
 * there. Credits and services get a line, and a panel only when something is
 * wrong with them; the full tables are in the report.
 */
export function buildCard(
  summary: Summary,
  detail: Detail = 'full',
  mentions = parseMentions(),
  previous?: Previous
) {
  // A run that wrote no report has not passed; it has not reported.
  const ok = !summary.noResults && summary.failed === 0 && summary.flaky === 0;

  const notice = creditNotice(summary.credits, summary.failed);
  const alert = notice && summary.credits?.problem ? mentionBlock(mentions) : null;

  const outcome = summary.noResults
    ? ({ label: 'No results', style: 'Attention' } as const)
    : OUTCOME[featureStatus(summary)];

  const body: unknown[] = [
    {
      type: 'Container',
      style: ok ? 'good' : 'attention',
      roundedCorners: true,
      items: [
        text(TITLE, { size: 'Large', weight: 'Bolder' }),
        {
          type: 'Container',
          spacing: 'Small',
          layouts: [
            {
              type: 'Layout.Flow',
              horizontalItemsAlignment: 'Left',
              columnSpacing: 'Small',
              rowSpacing: 'Small',
            },
          ],
          items: [
            badge(outcome.label, {
              style: outcome.style,
              appearance: 'Filled',
              tooltip: 'How the run ended',
            }),
            // Kept for a card posted on its own; in a thread the parent says it too.
            badge(summary.environment, { style: 'Accent', tooltip: 'Deployment under test' }),
          ],
        },
      ],
    },
    {
      type: 'FactSet',
      spacing: 'Medium',
      facts: [
        fact(
          'Result',
          `${summary.passed} passed · ${summary.failed} failed · ${summary.flaky} flaky · ${summary.skipped} skipped`
        ),
        fact('Duration', formatDuration(summary.durationMs)),
        fact('Compared with', previous ? previous.run : 'no earlier run found'),
      ],
    },
  ];

  const credits = summary.credits;
  const stranded = creditSplit(credits)?.stranded ?? 0;
  // The panel and its bar only when money went wrong: a notice, or credits left stuck.
  if (notice || stranded > 0) {
    const bar = creditChart(credits);
    body.push({
      type: 'Container',
      style: 'warning',
      spacing: 'Medium',
      items: [
        text('Credits', { weight: 'Bolder', color: 'Warning' }),
        text(
          clamp(notice ?? `${stranded} credits were not returned to the lab.`, MAX.failureError),
          { spacing: 'Small' }
        ),
        ...(alert && alert.text ? [text(alert.text, { spacing: 'Small' })] : []),
        ...(credits?.assigned === undefined
          ? []
          : [
              {
                type: 'FactSet',
                facts: [
                  fact('Credits assigned', String(credits.assigned)),
                  fact('Credits spent', credits.spent === undefined ? '—' : String(credits.spent)),
                  fact(
                    'Credits left',
                    credits.remaining === undefined ? '—' : String(credits.remaining)
                  ),
                ],
              },
            ]),
        ...(bar ? [bar] : []),
      ],
    });
  } else if (credits?.assigned !== undefined && credits.spent !== undefined) {
    body.push(
      text(
        `Credits: ${credits.spent} spent of ${credits.assigned}${credits.remaining === undefined ? '' : `, ${credits.remaining} left`}`,
        { size: 'Small', subtle: true, spacing: 'Medium' }
      )
    );
  }

  const services = summary.services ?? [];
  const down = services.filter((service) => service.status === 'down');
  if (down.length > 0) {
    body.push(
      text('Services down', {
        size: 'Medium',
        weight: 'Bolder',
        color: 'Attention',
        spacing: 'Medium',
      }),
      table(
        [3, 2, 2],
        [
          headerRow(['Service', 'Version', 'Status']),
          ...down.map((endpoint) => ({
            type: 'TableRow',
            cells: [
              cell(clamp(endpoint.label, MAX.serviceLabel), {
                weight: 'Bolder',
                note: endpoint.problem && clamp(endpoint.problem, MAX.problem),
              }),
              cell(endpoint.version ?? '—', { subtle: !endpoint.version }),
              statusCell(endpoint.status),
            ],
          })),
        ]
      )
    );
  }
  const answering = services.filter((service) => service.status === 'healthy');
  if (detail === 'full' && answering.length > 0) {
    body.push(
      text(
        `Services: ${answering
          .map((service) => `${service.label} ${clamp(service.version ?? '?', MAX.serviceVersion)}`)
          .join(' · ')}`,
        { size: 'Small', subtle: true, spacing: down.length > 0 ? 'Small' : 'Medium' }
      )
    );
  }

  const blocks = groupBlocks(summary.failures, previous, detail !== 'summary');
  // The summary keeps a few failures per section; the rest are counted, not named.
  const unlisted = summary.totalFailures - summary.failures.length;
  if (unlisted > 0) {
    // The badge counts every new failure; say how many of those are not named here.
    const listed = new Set(summary.failures.map(testId));
    const freshUnlisted =
      previous && summary.failedIds
        ? summary.failedIds.filter((id) => !listed.has(id) && !previous.ids.has(id)).length
        : 0;
    blocks.push(
      text(
        `…and ${unlisted} more in the report${freshUnlisted > 0 ? `, ${freshUnlisted} of them new` : ''}.`,
        { size: 'Small', subtle: true, spacing: 'Small' }
      )
    );
  }
  body.push(...blocks);

  return {
    type: 'message',
    attachments: [
      {
        contentType: 'application/vnd.microsoft.card.adaptive',
        content: {
          $schema: 'http://adaptivecards.io/schemas/adaptive-card.json',
          type: 'AdaptiveCard',
          version: '1.5',
          msteams: {
            width: 'Full',
            ...(alert && alert.entities.length > 0 ? { entities: alert.entities } : {}),
          },
          body,
          actions: [
            ...(summary.runUrl
              ? [{ type: 'Action.OpenUrl', title: 'Open the run', url: summary.runUrl }]
              : []),
            ...(summary.reportUrl
              ? [
                  {
                    type: 'Action.OpenUrl',
                    title: 'Download the full report',
                    url: summary.reportUrl,
                  },
                ]
              : []),
          ],
        },
      },
    ],
  };
}

function report(what: string, shape: string): void {
  console.log(`${what}\n  shape: ${shape}`);
  console.log(
    '  The endpoint accepted the request. If a flow is behind it, that is not yet a\n' +
      "  message: check the flow's run history if nothing appears in the channel."
  );
}

export async function send(webhook: string, body: unknown): Promise<boolean> {
  const response = await fetch(webhook, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    console.error(`Teams webhook failed: ${response.status} ${await response.text()}`);
    return false;
  }

  return true;
}

async function post(): Promise<void> {
  const webhook = process.env.MS_TEAMS_WEBHOOK_URI;
  const [summaryPath = 'test-results/summary.json'] = Bun.argv.slice(2);

  if (!webhook) {
    console.error('MS_TEAMS_WEBHOOK_URI is not set — skipping Teams notification.');
    return;
  }

  // The announce runs in the first minute of the job, so there is no summary yet.
  if (summaryPath === '--start') {
    const payload = buildThreadPayload(null);
    if (!(await send(webhook, payload))) process.exit(1);
    report(
      `Announced the thread ${payload.key || '(no key set)'}.`,
      '{ "key", "parent", "badge": "", "cards": [] }'
    );
    return;
  }

  if (summaryPath === '--stopped') {
    const replacedBy = process.env.E2E_REPLACED_BY ?? '';
    const to = process.env.E2E_STOPPED_TO ?? '';
    if (!(await send(webhook, buildStoppedPayload(to, replacedBy)))) process.exit(1);
    report(
      `Said the run stopped (${process.env.E2E_STOPPED_WHY ?? 'moved'})${replacedBy ? `, replaced by ${replacedBy}` : ''}.`,
      '{ "key", "parent", "badge", "cards": [ 1 ] }'
    );
    return;
  }

  const summary = (await Bun.file(summaryPath).json()) as Summary;
  const previous = await previousRun();

  if (process.env.TEAMS_LAYOUT === 'thread') {
    const payload = buildThreadPayload(summary, process.env, previous);
    if (!(await send(webhook, payload))) process.exit(1);
    report(
      `Sent ${payload.cards.length} cards in one request for the flow to thread.`,
      '{ "key", "parent", "badge", "cards": [ … ] }'
    );
    return;
  }

  if (process.env.TEAMS_LAYOUT === 'split') {
    const posts = buildPosts(summary, previous);

    for (const [index, item] of posts.entries()) {
      if (!(await send(webhook, item.message))) {
        process.exit(1);
      }
      console.log(`Sent ${index + 1}/${posts.length}: ${item.label} (${item.bytes} bytes).`);

      if (index < posts.length - 1) await Bun.sleep(1200);
    }

    report(
      `Sent ${posts.length} messages, one per card.`,
      '{ "type": "message", "attachments": [ … ] } each'
    );
    return;
  }

  const { card, detail, bytes } = buildCardWithinLimit(summary, previous);

  if (detail !== 'full') {
    console.error(
      `Card trimmed to "${detail}" at ${bytes} bytes to stay under the ${TEAMS_PAYLOAD_LIMIT} byte Teams limit.`
    );
  }

  if (!(await send(webhook, card))) process.exit(1);
  report(
    `Sent one message (${detail}, ${bytes} bytes).`,
    '{ "type": "message", "attachments": [ … ] }'
  );
}

if (import.meta.main) {
  await post();
}
