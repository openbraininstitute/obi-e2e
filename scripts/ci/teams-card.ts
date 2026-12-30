#!/usr/bin/env bun

/**
 * Posts the result of a run to Microsoft Teams as an Adaptive Card.
 *
 * Usage, with MS_TEAMS_WEBHOOK_URI set:
 *   bun scripts/ci/teams-card.ts test-results/summary.json   posts the result
 *   bun scripts/ci/teams-card.ts --start                     announces the thread at job start
 *   bun scripts/ci/teams-card.ts --stopped                   says why the run was cancelled
 *
 * The result comes from summarize-results.ts. `--stopped` reads the reason from E2E_STOPPED_WHY,
 * the new build from E2E_STOPPED_TO, and the URL of the run that replaced this one from
 * E2E_REPLACED_BY.
 */

// Loads the .env files. The webhook URL is in the `.local` file of the deployment.
import '@fixtures/run/env';
import type { CreditReport } from '@fixtures/run/credit-report';

import {
  isBackend,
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

/** Text colours that Adaptive Cards accept. */
export type TextColor = 'Default' | 'Dark' | 'Light' | 'Accent' | 'Good' | 'Warning' | 'Attention';

/** Background styles of an Adaptive Card container. */
export type ContainerStyle = 'default' | 'emphasis' | 'good' | 'attention' | 'warning' | 'accent';

/** Styles of a Teams badge. */
export type BadgeStyle =
  | 'Default'
  | 'Subtle'
  | 'Informative'
  | 'Accent'
  | 'Good'
  | 'Attention'
  | 'Warning';

const TITLE = 'Open Brain Institute Platform e2e';

const OUTCOME: Record<ReturnType<typeof featureStatus>, { label: string; style: BadgeStyle }> = {
  passed: { label: 'Passed', style: 'Good' },
  failed: { label: 'Failed', style: 'Attention' },
  flaky: { label: 'Flaky', style: 'Warning' },
  skipped: { label: 'Skipped', style: 'Subtle' },
};

/** Builds a text block. */
export function text(
  value: string,
  options: {
    size?: 'Small' | 'Default' | 'Medium' | 'Large';
    weight?: 'Lighter' | 'Default' | 'Bolder';
    color?: TextColor;
    subtle?: boolean;
    spacing?: 'None' | 'Small' | 'Default' | 'Medium';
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
  };
}

/** Builds a badge. Only Teams supports badges, so each one has a text fallback. */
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

/** The tag of each suite. The emoji tells the two apart where Teams shows no badge colours. */
const SUITE_TAGS: Record<string, { label: string; style: BadgeStyle }> = {
  Regular: { label: '⚡ Regular', style: 'Accent' },
  Slow: { label: '🐢 Slow', style: 'Informative' },
};

/** Builds the tag that says which suite a card is about, or nothing when the suite is unknown. */
function suiteTag(suite: string | undefined): unknown[] {
  if (!suite) return [];
  const { label, style } = SUITE_TAGS[suite] ?? { label: suite, style: 'Accent' };
  return [badge(label, { style, appearance: 'Filled', tooltip: 'Test suite' })];
}

/** Builds a container with a border. */
export function panel(
  items: unknown[],
  options: { spacing?: 'None' | 'Small' | 'Default' | 'Medium' } = {}
) {
  return {
    type: 'Container',
    showBorder: true,
    roundedCorners: true,
    verticalContentAlignment: 'Center',
    spacing: options.spacing,
    items,
  };
}

/** Builds a table cell, with an optional small note under the value. */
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

/** Builds the header row of a table. */
export function headerRow(labels: string[]) {
  return { type: 'TableRow', style: 'emphasis', cells: labels.map(headerCell) };
}

/** Builds a table. `columns` holds the relative column widths. */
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

/** Builds one entry of a `FactSet`. */
export function fact(title: string, value: string) {
  return { title, value };
}

/** Builds a small label followed by items such as badges. A fact can only hold text. */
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

/** One row of a small table: a label on the left, a value on the right. */
type PanelRow = { label: string; value: string; color?: TextColor; line?: boolean };

/** Builds a small table with a title, as one column of a `ColumnSet`. `line` draws a line above. */
function tableColumn(title: string, rows: PanelRow[]) {
  return {
    type: 'Column',
    width: 'stretch',
    showBorder: true,
    roundedCorners: true,
    items: [
      text(title, { weight: 'Bolder' }),
      ...rows.map((row) => ({
        type: 'ColumnSet',
        spacing: 'Small',
        separator: row.line,
        columns: [
          { type: 'Column', width: 'stretch', items: [text(row.label)] },
          {
            type: 'Column',
            width: 'auto',
            items: [text(row.value, { weight: 'Bolder', color: row.color })],
          },
        ],
      })),
    ],
  };
}

/** Builds the rows of the "Tests" table. A count of zero has no colour, so a red number is real. */
function testRows(summary: Summary): PanelRow[] {
  const rows = [
    ['🟢 Passed', summary.passed, 'Good'],
    ['🔴 Failed', summary.failed, 'Attention'],
    ['🟠 Flaky', summary.flaky, 'Warning'],
    ['🔵 Skipped', summary.skipped, 'Accent'],
  ] as const;
  return rows.map(([label, count, color]) => ({
    label,
    value: String(count),
    color: count > 0 ? color : undefined,
  }));
}

// Two decimals, as in the credit report, so that added − spent = left is exact.
const AMOUNT = new Intl.NumberFormat('en-US', { maximumFractionDigits: 2 });

/** Builds the rows of the "Credits" table, as a bill: added − spent = left. */
function creditRows(credits: CreditReport, added: number): PanelRow[] {
  const spent = credits.spent ?? creditSplit(credits)?.spent;
  return [
    { label: 'Added', value: AMOUNT.format(added) },
    {
      label: 'Spent',
      value: spent === undefined ? '—' : `− ${AMOUNT.format(spent)}`,
      color: 'Warning',
    },
    {
      label: 'Left',
      value: credits.remaining === undefined ? '—' : `= ${AMOUNT.format(credits.remaining)}`,
      color: 'Good',
      line: true,
    },
  ];
}

function clamp(value: string, max: number): string {
  return value.length <= max ? value : `${value.slice(0, max - 1)}…`;
}

/** Maximum number of characters shown for each kind of text. */
const MAX = {
  serviceLabel: 60,
  serviceVersion: 40,
  problem: 140,
  failureTitle: 160,
  failureError: 200,
  failureCause: 240,
  filePath: 120,
} as const;

/** The earlier run this one is compared with, and the ids of its failed tests. */
export type Previous = { run: string; ids: ReadonlySet<string> };

/** The groups in which the card lists failures. */
export type GroupKey = 'new' | 'failed' | 'known' | 'backend' | 'flaky';

/** Title and colour of each group, in display order: the most urgent group first. */
const GROUPS: Record<GroupKey, { title: string; color: TextColor }> = {
  new: { title: '🔴 New since the last run', color: 'Attention' },
  failed: { title: '🔴 Failed', color: 'Attention' },
  known: { title: '🟠 Already failing in the last run', color: 'Warning' },
  backend: { title: '⚪ Backend or environment', color: 'Default' },
  flaky: { title: '🟡 Flaky: passed on a retry', color: 'Warning' },
};

/**
 * Sorts failures into groups by what the reader must do.
 *
 * Without an earlier run to compare with, app failures go into `failed` instead of `new`.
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

/** Returns the error and its cause without ids and numbers, so that equal errors match. */
function errorSignature(failure: Failure): string {
  return `${failure.error}\n${failure.cause ?? ''}`
    .replace(/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/gi, '<id>')
    .replace(/\d+(\.\d+)?/g, '#');
}

/**
 * Builds one block per group, with one line per distinct error and the tests that had it.
 *
 * Without tests, the likely causes are left out too, so the card stays small in a full outage.
 */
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
      if (first.cause && withTests) {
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
 * Loads the failed tests of the previous run, from the published report site.
 *
 * The previous run has the same environment and suite. Runs without results, runs with a test
 * filter, and this run's own folder (published by its first attempt) are skipped. Only the ten
 * newest runs are checked: the newest folders may not have a slow suite.
 *
 * @returns undefined when there is no report site, no matching run, or no answer within 5 seconds.
 * Also undefined for an older summary with an incomplete failure list, because the missing tests
 * would look new.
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
    const ofEnvironment = runs.filter((name) => (name.split('-')[4] ?? 'staging') === environment);
    for (const run of ofEnvironment.slice(0, 10)) {
      const summary = (await get(`runs/${run}${suite}/summary.json`)) as Summary | undefined;
      if (!summary || summary.noResults) continue;
      if (summary.runUrl && summary.runUrl === workflowRunUrl(env)) continue;
      if (summary.grep) continue;
      if (!summary.failedIds && summary.totalFailures > summary.failures.length) return undefined;
      const ids =
        summary.failedIds ?? summary.failures.filter((f) => !f.flaky && !isBackend(f)).map(testId);
      return { run, ids: new Set(ids) };
    }
  } catch (error) {
    console.error(`No earlier run to compare with: ${String(error)}`);
  }
  return undefined;
}

/** Splits the assigned credits into spent, returned to the lab, and still in the project. */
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

/** A person to mention in Teams. */
export type Mention = { name: string; id: string };

/** Parses a list such as `Ada <id-1>, Alan <id-2>`. Entries in another format are ignored. */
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

/** One Teams message with its size, for the log. */
export type Post = { label: string; message: ReturnType<typeof message>; bytes: number };

function rootPost(summary: Summary, previous?: Previous): Post {
  const { card, bytes } = buildCardWithinLimit(summary, previous);
  return { label: 'summary', message: card, bytes };
}

/**
 * Builds the messages of a run: one card with the counts and the failed tests.
 *
 * Do not add a table of all features. Such cards were larger than the Teams flow accepts, and the
 * channel then showed nothing. The report has the full tables.
 */
export function buildPosts(summary: Summary, previous?: Previous): Post[] {
  return [rootPost(summary, previous)];
}

/**
 * Placeholder that the Teams flow replaces with the badges of the finished suites.
 *
 * The flow replaces the exact text `,"{{BADGES}}"`, comma included, so the array is also valid when
 * there are no badges. Always stringify the parent card without indentation, or the text will not
 * match.
 *
 * The flow stores the first parent card of a thread and reuses it. Later calls change only the
 * badges.
 */
export const BADGE_TOKEN = '{{BADGES}}';

/** Builds the parent card of the thread, under which both suites report. */
export function buildParentCard(env: NodeJS.ProcessEnv = process.env) {
  const release = env.E2E_RELEASE?.trim();
  const releaseUrl = env.E2E_RELEASE_URL?.trim();
  // The commit of core-web-app under test. The commit of this repository is `e2e-commit` below.
  const releaseCommit = env.E2E_RELEASE_COMMIT?.trim();
  // This card is built again when a suite finishes, hours later. The workflow sets E2E_STARTED
  // once, so "Started" stays the time the run began.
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
            // Seven characters, like the commit in the thread key.
            ...(releaseCommit ? [fact('Commit', releaseCommit.slice(0, 7))] : []),
            fact('e2e-commit', (env.E2E_COMMIT || env.GITHUB_SHA || '').slice(0, 7) || 'n/a'),
            // The build at the start of the run. The run stops when the build changes.
            ...(env.E2E_APP_VERSION?.trim() ? [fact('Build', env.E2E_APP_VERSION.trim())] : []),
            fact('Suites', env.E2E_SUITES || '—'),
            fact('Started', started),
          ],
        },
        // A fact can only hold text, and the environment is shown as a badge.
        labelledRow('Environment', [
          badge(environment, { style: 'Accent', tooltip: 'Deployment under test' }),
        ]),
      ],
      { spacing: 'Medium' }
    ),
    panel(
      // The label keeps the array non-empty while there are no badges, so the token can include
      // its leading comma.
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
 * Returns the result that a suite's badge shows after its name.
 *
 * The result is `passed`, `N flaky`, `N failed` or `no results`. With an earlier run to compare
 * with, failures read `N new · M known · K backend`.
 */
export function badgeVerdict(summary: Summary, previous?: Previous): string {
  if (summary.noResults) return 'no results';
  if (summary.failed > 0) {
    const app = summary.failedIds;
    if (!previous || !app) return `${summary.failed} failed`;
    const fresh = app.filter((id) => !previous.ids.has(id)).length;
    const parts = [
      [fresh, 'new'],
      [app.length - fresh, 'known'],
      [summary.backendIds?.length ?? 0, 'backend'],
    ] as const;
    return parts
      .filter(([count]) => count > 0)
      .map(([count, word]) => `${count} ${word}`)
      .join(' · ');
  }
  return summary.flaky > 0 ? `${summary.flaky} flaky` : 'passed';
}

/**
 * Builds the badge that the flow adds to the parent card for one suite, as a JSON string.
 *
 * The label holds the suite and its result. The tooltip holds the counts and the duration.
 */
export function buildBadge(summary: Summary, suiteName: string, previous?: Previous): string {
  // A run with no report has an unknown result.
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
 * Builds the request that the Teams flow expects, for an announcement or for a result.
 *
 * @param summary - Null to announce the thread. The payload then has no badge and no cards.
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
 * Builds the request for a run that was cancelled because something replaced it.
 *
 * Adds a grey badge to the parent card and one card that gives the reason: the build changed, or a
 * newer push to main started another run.
 *
 * @param to - Label of the new build.
 * @param replacedBy - URL of the run that replaced this one, or an empty string.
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
    ...suiteTag(env.E2E_SUITE),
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

const DAY = new Intl.DateTimeFormat('en-GB', { dateStyle: 'medium', timeZone: 'UTC' });

/** Builds the table of service versions, the newest release first: a new release can explain a failure. */
function serviceTable(services: ServiceSummary[]): unknown[] {
  const newestFirst = services.toSorted((left, right) =>
    (right.released ?? '').localeCompare(left.released ?? '')
  );

  return [
    text('Services', { weight: 'Bolder', spacing: 'Medium' }),
    table(
      [3, 2, 2],
      [
        headerRow(['Service', 'Version', 'Released']),
        ...newestFirst.map((service) => ({
          type: 'TableRow',
          cells: [
            cell(clamp(service.label, MAX.serviceLabel)),
            cell(clamp(service.version ?? '—', MAX.serviceVersion)),
            cell(service.released ? DAY.format(new Date(service.released)) : '—'),
          ],
        })),
      ]
    ),
  ];
}

/** Builds the card with as much detail as `TEAMS_PAYLOAD_LIMIT` allows. */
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

/** Maximum length of a card as a JSON string. */
export const TEAMS_PAYLOAD_LIMIT = 25_000;

/**
 * How much detail a card shows.
 *
 * - `full`: everything
 * - `sections`: without the table of service versions
 * - `summary`: also without the names of tests and the likely causes
 *
 * The counts of the run are always shown.
 */
export type Detail = 'full' | 'sections' | 'summary';

/**
 * Builds the card of one suite: its counts, then its failures grouped by what to do next.
 *
 * The deployment details are on the parent card and are not repeated here, except the environment,
 * because this card can also be posted alone. Credits and services get a warning panel only when
 * they have a problem. Failures over the section limit are counted, with the number of new ones.
 */
export function buildCard(
  summary: Summary,
  detail: Detail = 'full',
  mentions = parseMentions(),
  previous?: Previous
) {
  // A run with no report has an unknown result, so it is not a success.
  const ok = !summary.noResults && summary.failed === 0 && summary.flaky === 0;

  const notice = creditNotice(summary.credits, summary.failed);
  const alert = notice && summary.credits?.problem ? mentionBlock(mentions) : null;

  const outcome = summary.noResults
    ? ({ label: 'No results', style: 'Attention' } as const)
    : OUTCOME[featureStatus(summary)];

  const credits = summary.credits;
  const body: unknown[] = [
    {
      type: 'Container',
      style: ok ? 'good' : 'attention',
      roundedCorners: true,
      items: [
        text(summary.suite ? `${summary.suite} tests · ${summary.environment}` : TITLE, {
          size: 'Large',
          weight: 'Bolder',
        }),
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
            ...suiteTag(summary.suite),
            badge(outcome.label, {
              style: outcome.style,
              appearance: 'Filled',
              tooltip: 'How the run ended',
            }),
            badge(summary.environment, { style: 'Accent', tooltip: 'Deployment under test' }),
          ],
        },
      ],
    },
    {
      type: 'ColumnSet',
      spacing: 'Medium',
      columns: [
        tableColumn('Tests', testRows(summary)),
        ...(credits?.assigned === undefined
          ? []
          : [tableColumn('Credits', creditRows(credits, credits.assigned))]),
      ],
    },
    text(
      `Took ${formatDuration(summary.durationMs)} · ` +
        (previous ? `compared with ${previous.run}` : 'no earlier run to compare with'),
      { size: 'Small', subtle: true, spacing: 'Small' }
    ),
  ];

  const stranded = creditSplit(credits)?.stranded ?? 0;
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
        ...(bar ? [bar] : []),
      ],
    });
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
              cell('● Down', { weight: 'Bolder', color: 'Attention', style: 'attention' }),
            ],
          })),
        ]
      )
    );
  }
  const blocks = groupBlocks(summary.failures, previous, detail !== 'summary');
  const unlisted = summary.totalFailures - summary.failures.length;
  if (unlisted > 0) {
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

  const slowRuns = summary.slowRuns ?? [];
  if (slowRuns.length > 0) {
    body.push(
      panel(
        [
          text(`⏳ Passed, but slow · ${slowRuns.length}`, { weight: 'Bolder', color: 'Warning' }),
          ...(detail === 'summary' ? [] : slowRuns).map((run) =>
            text(
              `${clamp(run.title.replace(`${run.file} › `, ''), MAX.failureTitle)}: ${run.note}`,
              { size: 'Small', spacing: 'Small' }
            )
          ),
        ],
        { spacing: 'Small' }
      )
    );
  }

  const answering = services.filter((service) => service.status === 'healthy');
  if (detail === 'full' && answering.length > 0) body.push(...serviceTable(answering));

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

/** Posts JSON to a webhook. Logs the answer and returns false when the webhook refuses it. */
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

/** Posts what the command line asks for. TEAMS_LAYOUT selects `thread`, `split` or one message. */
async function post(): Promise<void> {
  const webhook = process.env.MS_TEAMS_WEBHOOK_URI;
  const [summaryPath = 'test-results/summary.json'] = Bun.argv.slice(2);

  if (!webhook) {
    console.error('MS_TEAMS_WEBHOOK_URI is not set — skipping Teams notification.');
    return;
  }

  // The announcement is sent at the start of the job, so there is no summary yet.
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

  const summary: Summary = {
    ...((await Bun.file(summaryPath).json()) as Summary),
    suite: process.env.E2E_SUITE,
  };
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
