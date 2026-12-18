/** The seed each scenario keeps beside its spec, read and checked. */

import * as fs from 'node:fs';
import * as path from 'node:path';

import { DEPLOYMENT_ENVS, type DeploymentEnv, deploymentEnv } from '../run/env';

/** One workflow: how to reach it, what to select, and its configurations. */
export type ScanConfigFixture = {
  name: string;
  activity: ScanConfigActivity;
  env: DeploymentEnv[];
  workflow: {
    label: string;
    type: string;
    confirmsCost?: boolean;
  };
  schemaName: string;
  selection: ScanConfigSelection;
  requires?: {
    featureFlag?: string;
  };
  cases: ScanConfigCase[];
};

export type ScanConfigCase = {
  name: string;
  /**
   * What this case picks: the seed's own selection, or, when the case names an
   * `entity`, that one entity in its place. A seed can then run one workflow on
   * several circuits, each case with the results its own circuit gives.
   */
  selection: ScanConfigSelection;
  /** A run too long for the nightly suite. It runs in the slow job instead. */
  slow?: boolean;
  /**
   * Set false for a campaign that is generated and read but never started.
   *
   * A simulation the lab cannot afford still has a form worth covering: the
   * case runs to the point where the launch button is offered and stops there,
   * so the workflow keeps its test without the launch that would be refused.
   */
  launch?: boolean;
  config: Record<string, unknown>;
  expect: {
    coordinateCount: number;
    /**
     * Credits the cost dialog totals before the launch is confirmed, as a
     * whole number the dialog prints. Left out, the cost is confirmed unread.
     */
    cost?: number;
    /**
     * Words the notice must hold when the service refuses the launch, as it
     * does for an extraction too large to run. The campaign then never starts,
     * so a refused case names nothing it completed.
     */
    refused?: string;
    generated?: ScanConfigFiles;
    /**
     * What each coordinate holds once its run finished, in the order the
     * results tab lists them, which is the order of the scanned values. A seed
     * may give one object instead of a list: the first coordinate's. Left out
     * when the run is too long to sit through: it only has to start.
     */
    completed?: ScanConfigCompleted[];
  };
};

/** What a finished run holds, and how long it is given to get there. */
export type ScanConfigCompleted = ScanConfigFiles & {
  /**
   * Minutes the run may take, from a run somebody watched.
   *
   * Left out, a case falls back to the blanket budget for its kind, and a `slow`
   * one is given four hours — long enough that a run which stalls holds the job
   * until it runs out of clock rather than failing while the reason is still
   * legible. A case that has been timed says so here instead.
   */
  within?: number;
  /**
   * The nodes the registered circuit holds, by population type, as its nodes
   * table counts them: `{ "biophysical": 520, "point_process": 1789 }`.
   */
  populations?: Record<string, number>;
  /**
   * Every node population the registered circuit holds, by name, whatever its
   * type: the virtual ones carry the names that tell them apart.
   */
  populationNames?: string[];
  /** What the registered circuit came from, as its details page names them. */
  provenance?: ScanConfigProvenance;
};

/**
 * A derived circuit's root, the circuit its ancestry starts from, and its
 * parent, the one it was derived from directly.
 */
export type ScanConfigProvenance = { root: string; parent: string };

export type ScanConfigScope = 'public' | 'project';

export type ScanConfigFiles = {
  inputs: string[];
  outputs: string[];
  views?: Record<string, ScanConfigView>;
};

/**
 * What opening one file shows: the text a pane holds, or, for the entity a run
 * registered, the properties its card reads out.
 */
export type ScanConfigView = string[] | Record<string, string>;

type SelectionBase = {
  scope?: ScanConfigScope;
};

/**
 * One entity a seed picks. The name is what a user types into the search; the
 * id, this deployment's copy of it, settles which row the search meant.
 *
 * A seed gives the id as one string, or as `{ "staging": …, "production": … }`
 * where the two deployments hold different copies (nbS1 does). Only an entity
 * the run itself registers, picked from the project, has no id before the run:
 * the spec passes the one it read.
 */
export type ScanConfigEntity = { name: string; id?: string };

export type ScanConfigSelection =
  | { mode: 'none' }
  | (SelectionBase & { mode: 'single'; entities: [ScanConfigEntity] })
  | (SelectionBase & {
      mode: 'multiple';
      entities: ScanConfigEntity[];
      prerequisite?: string;
    });

export const SCAN_CONFIG_ACTIVITIES = [
  'build',
  'simulate',
  'extract',
  'process',
  'optimize',
] as const;
export type ScanConfigActivity = (typeof SCAN_CONFIG_ACTIVITIES)[number];

/**
 * A scenario folder keeps its seed beside its spec, under this name.
 *
 * A case that drives a second workflow — the extraction an optimization aims
 * at, the simulation of what a build registered — names its own file beside
 * this one with a case-level `Seed:`, so the folder still stands alone.
 */
export const SEED_NAME = 'seed.json';

const SCENARIOS_DIR = path.resolve(import.meta.dirname, '..', '..', 'scenarios');

/** Whether this workflow runs on the deployment under test. */
export function runsOnThisDeployment(fixture: ScanConfigFixture): boolean {
  return fixture.env.includes(deploymentEnv());
}

/** The skip message for a workflow this deployment does not offer. */
export function notDeployedHere(fixture: ScanConfigFixture): string {
  if (fixture.env.length === 0) {
    return `"${fixture.workflow.label}" runs on no deployment yet: its fixture names none.`;
  }

  return (
    `"${fixture.workflow.label}" is not offered on ${deploymentEnv()}: ` +
    `the fixture declares ${fixture.env.join(', ')}.`
  );
}

/** Every seed under the scenarios, at any depth: each JSON file there is one. */
export function seedFiles(): string[] {
  return fs
    .readdirSync(SCENARIOS_DIR, { recursive: true })
    .flatMap((entry) => {
      const relative = String(entry);
      if (path.extname(relative) !== '.json') return [];
      return [path.join(SCENARIOS_DIR, relative)];
    })
    .toSorted();
}

/**
 * A seed beside a spec. A spec passes its own `import.meta.dir`, and a file
 * name only when a case names one other than `seed.json`.
 */
export function loadSeed(folder: string, name: string = SEED_NAME): ScanConfigFixture {
  const file = path.join(folder, name);
  const raw: unknown = JSON.parse(fs.readFileSync(file, 'utf8'));
  return parseScanConfigFixture(raw, path.relative(process.cwd(), file));
}

/** Reads a fixture, and fails naming the field that is wrong. */
export function parseScanConfigFixture(value: unknown, source: string): ScanConfigFixture {
  const fail = (message: string): never => {
    throw new Error(`${source}: ${message}`);
  };
  const object = (v: unknown, at: string): Record<string, unknown> => {
    if (!v || typeof v !== 'object' || Array.isArray(v)) fail(`${at} must be an object`);
    return v as Record<string, unknown>;
  };
  const text = (v: unknown, at: string): string => {
    if (typeof v !== 'string' || v.trim() === '') fail(`${at} must be a non-empty string`);
    return v as string;
  };

  const root = object(value, 'the fixture');
  const activity = text(root.activity, 'activity');
  if (!SCAN_CONFIG_ACTIVITIES.includes(activity as ScanConfigActivity)) {
    fail(`activity must be one of ${SCAN_CONFIG_ACTIVITIES.join(', ')}, got "${activity}"`);
  }

  const envs = root.env;
  if (!Array.isArray(envs)) {
    fail(
      `env must be a list of ${DEPLOYMENT_ENVS.join(' or ')}, empty if the workflow ` +
        'runs nowhere yet'
    );
  }
  for (const [index, name] of (envs as unknown[]).entries()) {
    if (!DEPLOYMENT_ENVS.includes(name as DeploymentEnv)) {
      fail(
        `env[${index}] must be one of ${DEPLOYMENT_ENVS.join(', ')}, got ${JSON.stringify(name)}`
      );
    }
  }

  const workflow = object(root.workflow, 'workflow');
  const selection = object(root.selection, 'selection');
  const mode = text(selection.mode, 'selection.mode');
  if (mode !== 'single' && mode !== 'multiple' && mode !== 'none') {
    fail(`selection.mode must be "none", "single" or "multiple", got "${mode}"`);
  }

  const scope = selection.scope;
  if (scope !== undefined && scope !== 'public' && scope !== 'project') {
    fail(`selection.scope must be "public" or "project", got "${String(scope)}"`);
  }

  const listed = mode === 'none' ? [] : selection.entities;
  if (mode !== 'none') {
    if (!Array.isArray(listed) || listed.length === 0) {
      fail('selection.entities must list at least one entity');
    }
    if (mode === 'single' && (listed as unknown[]).length !== 1) {
      fail('selection.mode "single" takes exactly one entity');
    }
  }
  const entities = (listed as unknown[]).map((entity, index) =>
    parseEntity(entity, `selection.entities[${index}]`, scope, fail, text, object)
  );

  const cases = root.cases;
  if (!Array.isArray(cases) || cases.length === 0) {
    fail('cases must hold at least one configuration');
  }

  const config = root.config;
  if (config !== undefined) {
    fail('config moved inside cases: give each configuration its own entry');
  }

  const seedSelection = {
    mode,
    ...(mode === 'none' ? {} : { entities }),
    ...(scope === undefined ? {} : { scope: scope as ScanConfigScope }),
    ...(selection.prerequisite === undefined
      ? {}
      : { prerequisite: text(selection.prerequisite, 'selection.prerequisite') }),
  } as ScanConfigSelection;

  const confirmsCost = workflow.confirmsCost !== false;
  const parsedCases = (cases as unknown[]).map((entry, index) =>
    parseCase(
      object(entry, `cases[${index}]`),
      `cases[${index}]`,
      seedSelection,
      fail,
      text,
      object
    )
  );
  const priced = parsedCases.findIndex((entry) => entry.expect.cost !== undefined);
  if (!confirmsCost && priced >= 0) {
    fail(`cases[${priced}].expect.cost names a cost, but this workflow shows no cost to confirm`);
  }

  return {
    name: text(root.name, 'name'),
    activity: activity as ScanConfigActivity,
    env: envs as DeploymentEnv[],
    workflow: {
      label: text(workflow.label, 'workflow.label'),
      type: text(workflow.type, 'workflow.type'),
      confirmsCost,
    },
    schemaName: text(root.schemaName, 'schemaName'),
    selection: seedSelection,
    ...(root.requires === undefined
      ? {}
      : { requires: parseRequires(object(root.requires, 'requires'), fail) }),
    cases: parsedCases,
  };
}

type TextReader = (value: unknown, at: string) => string;
type ObjectReader = (value: unknown, at: string) => Record<string, unknown>;

/** One entity of a selection, `{ name, id }`, with the id of this deployment's copy. */
function parseEntity(
  value: unknown,
  at: string,
  scope: unknown,
  fail: (message: string) => never,
  text: TextReader,
  object: ObjectReader
): ScanConfigEntity {
  if (typeof value === 'string') {
    fail(`${at} must be { "name": …, "id": … }: the name is searched for, the id picks the row`);
  }
  const entry = object(value, at);
  const name = text(entry.name, `${at}.name`);

  const id = entry.id;
  if (id === undefined) {
    if (scope !== 'project') {
      fail(
        `${at}.id must give the entity's id, or one per deployment ` +
          '{ "staging": …, "production": … }; only an entity the run registers goes without one'
      );
    }
    return { name };
  }
  if (typeof id === 'string') return { name, id: text(id, `${at}.id`) };

  const ids = object(id, `${at}.id`);
  for (const env of DEPLOYMENT_ENVS) text(ids[env], `${at}.id.${env}`);
  return { name, id: ids[deploymentEnv()] as string };
}

/** The seed's selection, or the one entity a case picks in its place. */
function caseSelection(
  entity: unknown,
  seed: ScanConfigSelection,
  at: string,
  fail: (message: string) => never,
  text: TextReader,
  object: ObjectReader
): ScanConfigSelection {
  if (entity === undefined) return seed;
  // A multiple pick takes a list, and a case that wants a different list is a seed of its own.
  if (seed.mode !== 'single') {
    fail(`${at}.entity replaces a single pick, but selection.mode is "${seed.mode}"`);
  }
  const single = seed as Extract<ScanConfigSelection, { mode: 'single' }>;
  return {
    ...single,
    entities: [parseEntity(entity, `${at}.entity`, single.scope, fail, text, object)],
  };
}

function parseCase(
  entry: Record<string, unknown>,
  at: string,
  seedSelection: ScanConfigSelection,
  fail: (message: string) => never,
  text: TextReader,
  object: ObjectReader
): ScanConfigCase {
  const config = object(entry.config, `${at}.config`);
  if (Object.keys(config).length === 0) {
    fail(`${at}.config must name at least one root element`);
  }

  const expected = object(entry.expect, `${at}.expect`);
  if (expected.built !== undefined) {
    fail(
      `${at}.expect.built moved into completed.views: name the entity by its file, and give ` +
        'the properties its card reads out'
    );
  }

  const coordinateCount = expected.coordinateCount;
  if (!Number.isInteger(coordinateCount) || (coordinateCount as number) < 1) {
    fail(`${at}.expect.coordinateCount must be a positive integer`);
  }

  const cost = expected.cost;
  if (cost !== undefined && (!Number.isInteger(cost) || (cost as number) < 0)) {
    fail(`${at}.expect.cost must be the whole number of credits the launch is estimated at`);
  }
  const slow = entry.slow;
  if (slow !== undefined && typeof slow !== 'boolean') {
    fail(`${at}.slow must be true or false`);
  }

  const launch = entry.launch;
  if (launch !== undefined && typeof launch !== 'boolean') {
    fail(`${at}.launch must be true or false`);
  }

  if (launch === false && expected.completed !== undefined) {
    fail(`${at} cannot expect a completed run when it never launches one`);
  }
  if (launch === false && cost !== undefined) {
    fail(`${at} cannot expect a launch cost when it never launches`);
  }
  const refused = expected.refused;
  if (refused !== undefined && (typeof refused !== 'string' || refused.trim() === '')) {
    fail(`${at}.expect.refused must be the words the refusal notice holds`);
  }
  if (refused !== undefined && launch === false) {
    fail(`${at} cannot expect a refused launch when it never launches`);
  }
  if (refused !== undefined && expected.completed !== undefined) {
    fail(`${at} cannot expect a completed run when its launch is refused`);
  }

  return {
    name: text(entry.name, `${at}.name`),
    selection: caseSelection(entry.entity, seedSelection, at, fail, text, object),
    ...(slow === true ? { slow: true } : {}),
    ...(launch === false ? { launch: false } : {}),
    config,
    expect: {
      coordinateCount: coordinateCount as number,
      ...(cost === undefined ? {} : { cost: cost as number }),
      ...(refused === undefined ? {} : { refused: refused as string }),
      ...(expected.generated === undefined
        ? {}
        : { generated: parseFiles(expected.generated, `${at}.expect.generated`, fail) }),
      ...(expected.completed === undefined
        ? {}
        : {
            completed: parseCompletedList(
              expected.completed,
              coordinateCount as number,
              `${at}.expect.completed`,
              fail
            ),
          }),
    },
  };
}

function parseRequires(
  requires: Record<string, unknown>,
  fail: (message: string) => never
): { featureFlag?: string } {
  const flag = requires.featureFlag;
  if (flag === undefined) return {};
  if (typeof flag !== 'string' || flag.trim() === '') {
    fail('requires.featureFlag must be a non-empty string');
  }
  return { featureFlag: flag as string };
}

/** One coordinate's finished run, or a list of them, one per coordinate. */
function parseCompletedList(
  value: unknown,
  coordinateCount: number,
  at: string,
  fail: (message: string) => never
): ScanConfigCompleted[] {
  if (!Array.isArray(value)) return [parseCompleted(value, at, fail)];
  if (value.length !== coordinateCount) {
    fail(
      `${at} lists ${value.length} coordinates; name one entry for each of the ${coordinateCount}`
    );
  }
  return value.map((entry, index) => parseCompleted(entry, `${at}[${index}]`, fail));
}

/** The files a finished run holds, and the minutes it is given to finish. */
function parseCompleted(
  value: unknown,
  at: string,
  fail: (message: string) => never
): ScanConfigCompleted {
  const files = parseFiles(value, at, fail);
  const { within, populations, populationNames, provenance } = value as Record<string, unknown>;

  if (
    within !== undefined &&
    (typeof within !== 'number' || !Number.isFinite(within) || within <= 0)
  ) {
    fail(`${at}.within must be the number of minutes the run may take`);
  }
  const counts = populations as Record<string, unknown> | undefined;
  if (
    counts !== undefined &&
    (!counts ||
      typeof counts !== 'object' ||
      Array.isArray(counts) ||
      Object.keys(counts).length === 0 ||
      !Object.values(counts).every((count) => Number.isInteger(count) && (count as number) > 0))
  ) {
    fail(`${at}.populations must map each population type to the nodes it holds`);
  }
  const names = populationNames as unknown[] | undefined;
  if (
    names !== undefined &&
    (!Array.isArray(names) ||
      names.length === 0 ||
      !names.every((name) => typeof name === 'string' && name.trim() !== ''))
  ) {
    fail(`${at}.populationNames must list every population the circuit holds, by name`);
  }
  const given = provenance as Record<string, unknown> | undefined;
  if (
    given !== undefined &&
    (!given ||
      typeof given !== 'object' ||
      !['root', 'parent'].every(
        (key) => typeof given[key] === 'string' && (given[key] as string).trim() !== ''
      ))
  ) {
    fail(`${at}.provenance must name the circuit's "root" and its "parent"`);
  }

  return {
    ...files,
    ...(within === undefined ? {} : { within: within as number }),
    ...(counts === undefined ? {} : { populations: counts as Record<string, number> }),
    ...(names === undefined ? {} : { populationNames: names as string[] }),
    ...(given === undefined ? {} : { provenance: given as ScanConfigProvenance }),
  };
}

function parseFiles(value: unknown, at: string, fail: (message: string) => never): ScanConfigFiles {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    fail(`${at} must be an object with "inputs" and "outputs"`);
  }

  const record = value as Record<string, unknown>;
  const views = record.views;
  if (views !== undefined && (!views || typeof views !== 'object' || Array.isArray(views))) {
    fail(`${at}.views must map a file name to what opening it shows`);
  }

  return {
    inputs: parseFileNames(record.inputs, `${at}.inputs`, fail),
    outputs: parseFileNames(record.outputs, `${at}.outputs`, fail),
    ...(views === undefined
      ? {}
      : {
          views: Object.fromEntries(
            Object.entries(views as Record<string, unknown>).map(([file, shown]) => [
              file,
              parseView(shown, `${at}.views["${file}"]`, fail),
            ])
          ),
        }),
  };
}

/** A pane holds text; an entity card reads out properties. */
function parseView(value: unknown, at: string, fail: (message: string) => never): ScanConfigView {
  if (Array.isArray(value)) return parseFileNames(value, at, fail);

  if (!value || typeof value !== 'object') {
    fail(`${at} must be a list of the text its pane shows, or the properties its card reads out`);
  }

  const properties = value as Record<string, unknown>;
  if (Object.keys(properties).length === 0) {
    fail(`${at} must name at least one property a user can read`);
  }

  for (const [label, shown] of Object.entries(properties)) {
    if (typeof shown !== 'string' || shown.trim() === '') {
      fail(`${at}["${label}"] must be the value shown, as a string`);
    }
  }

  return properties as Record<string, string>;
}

function parseFileNames(value: unknown, at: string, fail: (message: string) => never): string[] {
  if (!Array.isArray(value)) fail(`${at} must be a list of file names`);
  for (const [index, name] of (value as unknown[]).entries()) {
    if (typeof name !== 'string' || name.trim() === '') {
      fail(`${at}[${index}] must be a non-empty string`);
    }
  }
  return value as string[];
}

/**
 * A count the seed says the card of the entity a coordinate's finished run
 * registered reads, such as its "Number of neurons", as a number. The card groups digits
 * as "30'190", so the apostrophes and commas are dropped before reading it.
 */
export function cardCount(configuration: ScanConfigCase, label: string, coordinate = 0): number {
  const cards = Object.values(configuration.expect.completed?.[coordinate]?.views ?? {}).filter(
    (view): view is Record<string, string> => !Array.isArray(view)
  );
  const shown = cards.find((card) => label in card)?.[label];
  if (shown === undefined) {
    throw new Error(`"${configuration.name}" names no "${label}" on a card it completes.`);
  }
  const digits = shown.replaceAll(/['’,]/g, '');
  const count = Number(digits);
  // A blank value reads as 0 to Number(), so only digits make a count.
  if (!/^\d+$/.test(digits)) {
    throw new Error(`"${configuration.name}": "${label}" reads "${shown}", which is no count.`);
  }
  return count;
}

/** What one coordinate of the case completes, the first by default. */
export function completedRun(configuration: ScanConfigCase, coordinate = 0): ScanConfigCompleted {
  const run = configuration.expect.completed?.[coordinate];
  if (!run) {
    throw new Error(`"${configuration.name}" names no run for coordinate ${coordinate + 1}.`);
  }
  return run;
}

/**
 * The function a spec reads each circuit expectation through. The shared
 * campaign steps read none of them: they check the circuit's own pages, which
 * a spec opens at the point that suits it. So a seed naming one needs a spec
 * beside it that calls its reader, or it would be accepted and never checked.
 */
export const CIRCUIT_EXPECTATION_READERS = {
  populations: 'expectedPopulations',
  populationNames: 'expectedPopulationNames',
  provenance: 'checkProvenance',
} as const;

type CircuitExpectation = keyof typeof CIRCUIT_EXPECTATION_READERS;

/** The nodes per population type the seed says a coordinate's circuit holds. */
export function expectedPopulations(
  configuration: ScanConfigCase,
  coordinate = 0
): Record<string, number> {
  const { populations } = completedRun(configuration, coordinate);
  if (!populations) throw new Error(`"${configuration.name}" names no populations to count.`);
  return populations;
}

/** Every population, by name, the seed says a coordinate's circuit holds. */
export function expectedPopulationNames(configuration: ScanConfigCase, coordinate = 0): string[] {
  const { populationNames } = completedRun(configuration, coordinate);
  if (!populationNames) {
    throw new Error(`"${configuration.name}" names no populations to look for.`);
  }
  return populationNames;
}

/**
 * Each circuit expectation a seed names that none of `specSources` reads, as
 * `<case>: <field>`. Empty when every one is read.
 */
export function unreadCircuitExpectations(
  fixture: ScanConfigFixture,
  specSources: string[]
): string[] {
  const named = new Map<CircuitExpectation, string[]>();
  for (const configuration of fixture.cases) {
    for (const run of configuration.expect.completed ?? []) {
      for (const field of Object.keys(CIRCUIT_EXPECTATION_READERS) as CircuitExpectation[]) {
        if (run[field] === undefined) continue;
        named.set(field, [...(named.get(field) ?? []), configuration.name]);
      }
    }
  }
  return [...named].flatMap(([field, cases]) =>
    specSources.some((source) => source.includes(`${CIRCUIT_EXPECTATION_READERS[field]}(`))
      ? []
      : [...new Set(cases)].map((name) => `${name}: ${field}`)
  );
}
