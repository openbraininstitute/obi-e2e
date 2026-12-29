/** Loads and validates the seed file that each scenario keeps next to its spec. */

import * as fs from 'node:fs';
import * as path from 'node:path';

import { DEPLOYMENT_ENVS, type DeploymentEnv, deploymentEnv } from '../run/env';

/** One seed file: a workflow, the entity to select for it, and the configurations to run. */
export type ScanConfigFixture = {
  name: string;
  activity: ScanConfigActivity;
  /** The deployments that offer this workflow. Empty when none does yet. */
  env: DeploymentEnv[];
  workflow: {
    label: string;
    type: string;
    /** False when the workflow launches without a dialog that shows the cost. Defaults to true. */
    confirmsCost?: boolean;
  };
  schemaName: string;
  selection: ScanConfigSelection;
  requires?: {
    featureFlag?: string;
  };
  cases: ScanConfigCase[];
};

/** One configuration of a workflow, and what the test expects from it. */
export type ScanConfigCase = {
  name: string;
  /**
   * What this case selects: its own `entity` when the seed gives one, else the seed's selection.
   *
   * This lets one seed run the same workflow on several circuits.
   */
  selection: ScanConfigSelection;
  /** True for a run that is too long for the regular suite. It runs in the slow job. */
  slow?: boolean;
  /**
   * False for a campaign that is generated and checked but never launched.
   *
   * Use it for a run the lab cannot afford: the test stops when the launch button is available.
   */
  launch?: boolean;
  /** The values to enter, by root element of the form. */
  config: Record<string, unknown>;
  expect: {
    /** Number of coordinates (runs) the campaign generates. */
    coordinateCount: number;
    /**
     * Total credits the cost dialog shows, as a whole number. When unset, the cost is not checked.
     */
    cost?: number;
    /**
     * Text the notice must contain when the service refuses the launch, for example because an
     * extraction is too large. Such a case cannot have `completed`.
     */
    refused?: string;
    /** The files each coordinate holds before the launch. */
    generated?: ScanConfigFiles;
    /**
     * What each coordinate holds after its run, in the order of the results tab (the order of the
     * scanned values).
     *
     * A seed can give one object instead of a list: it describes the first coordinate. When unset,
     * the test checks only that the run starts.
     */
    completed?: ScanConfigCompleted[];
  };
};

/** What a finished run holds, and how long it is expected to take. */
export type ScanConfigCompleted = ScanConfigFiles & {
  /**
   * Expected duration in minutes, measured on a real run.
   *
   * This is not a limit: a longer run that succeeds passes, and the report marks it as slow.
   * Defaults to 15 minutes, or 4 hours for a `slow` case.
   */
  within?: number;
  /**
   * Number of nodes in the registered circuit, by population type, such as
   * `{ "biophysical": 520, "point_process": 1789 }`.
   */
  populations?: Record<string, number>;
  /** Names of all node populations in the registered circuit, virtual ones included. */
  populationNames?: string[];
  /** The circuits the registered circuit was derived from, as its details page names them. */
  provenance?: ScanConfigProvenance;
};

/**
 * The origin of a derived circuit: `root` is the first circuit of its ancestry, and `parent` is the
 * one it was derived from directly.
 */
export type ScanConfigProvenance = { root: string; parent: string };

/** Where an entity is listed: among the public ones or in the project. */
export type ScanConfigScope = 'public' | 'project';

/** The input and output files of one coordinate, and what opening some of them shows. */
export type ScanConfigFiles = {
  inputs: string[];
  outputs: string[];
  views?: Record<string, ScanConfigView>;
};

/**
 * What opening one file shows: the texts in its pane, or the properties on the card of a registered
 * entity.
 */
export type ScanConfigView = string[] | Record<string, string>;

type SelectionBase = {
  scope?: ScanConfigScope;
};

/**
 * One entity a seed selects. The test searches by `name`, and `id` identifies the right row.
 *
 * In the seed file, `id` is one string, or `{ "staging": …, "production": … }` when each deployment
 * has its own copy. Only an entity that the run itself registers has no id in the seed: the spec
 * passes the id it read.
 */
export type ScanConfigEntity = { name: string; id?: string };

/** What to select before the editor opens: nothing, one entity, or several. */
export type ScanConfigSelection =
  | { mode: 'none' }
  | (SelectionBase & { mode: 'single'; entities: [ScanConfigEntity] })
  | (SelectionBase & {
      mode: 'multiple';
      entities: ScanConfigEntity[];
      prerequisite?: string;
    });

/** The workflow activities the editor supports. */
export const SCAN_CONFIG_ACTIVITIES = [
  'build',
  'simulate',
  'extract',
  'process',
  'optimize',
] as const;
/** One of {@link SCAN_CONFIG_ACTIVITIES}. */
export type ScanConfigActivity = (typeof SCAN_CONFIG_ACTIVITIES)[number];

/**
 * Default name of the seed file in a scenario folder.
 *
 * A case that runs a second workflow names another file in the same folder with a case-level
 * `Seed:`.
 */
export const SEED_NAME = 'seed.json';

const SCENARIOS_DIR = path.resolve(import.meta.dirname, '..', '..', 'scenarios');

/** Whether this workflow is available on the deployment under test. */
export function runsOnThisDeployment(fixture: ScanConfigFixture): boolean {
  return fixture.env.includes(deploymentEnv());
}

/** Returns the skip message for a workflow this deployment does not offer. */
export function notDeployedHere(fixture: ScanConfigFixture): string {
  if (fixture.env.length === 0) {
    return `"${fixture.workflow.label}" runs on no deployment yet: its fixture names none.`;
  }

  return (
    `"${fixture.workflow.label}" is not offered on ${deploymentEnv()}: ` +
    `the fixture declares ${fixture.env.join(', ')}.`
  );
}

/** Lists the paths of all seed files: every JSON file under `scenarios/`, at any depth. */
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
 * Loads and validates a seed file.
 *
 * @param folder - Folder of the spec, usually `import.meta.dir`.
 * @param name - File name, only when the case does not use the default one.
 * @throws When the file is not a valid seed.
 */
export function loadSeed(folder: string, name: string = SEED_NAME): ScanConfigFixture {
  const file = path.join(folder, name);
  const raw: unknown = JSON.parse(fs.readFileSync(file, 'utf8'));
  return parseScanConfigFixture(raw, path.relative(process.cwd(), file));
}

/**
 * Validates the content of a seed file and returns it as a fixture.
 *
 * @param source - Name of the file, used in error messages.
 * @throws On the first invalid field. The message names the field.
 */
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

/** Reads one `{ name, id }` entity and keeps the id for this deployment. */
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

/** Returns the seed's selection, with its entity replaced when the case names its own. */
function caseSelection(
  entity: unknown,
  seed: ScanConfigSelection,
  at: string,
  fail: (message: string) => never,
  text: TextReader,
  object: ObjectReader
): ScanConfigSelection {
  if (entity === undefined) return seed;
  // A case cannot replace a list of entities. A different list needs its own seed file.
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

/**
 * Reads `completed`: one object for the first coordinate, or a list with one entry per coordinate.
 */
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

/** Reads what one finished run holds, and its expected duration. */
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
    fail(`${at}.within must be the number of minutes the run is expected to take`);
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

/** Reads one view: a list of texts for a pane, or an object of properties for an entity card. */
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
 * Reads a count, such as "Number of neurons", from the entity card the seed expects.
 *
 * The card groups digits, as in "30'190", so apostrophes and commas are removed first.
 *
 * @param coordinate - Index of the coordinate, from 0.
 * @throws When no card has this label, or its value is not a whole number.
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
  // `Number('')` is 0, so check that the text contains only digits.
  if (!/^\d+$/.test(digits)) {
    throw new Error(`"${configuration.name}": "${label}" reads "${shown}", which is no count.`);
  }
  return count;
}

/**
 * Returns what the seed expects from one finished coordinate.
 *
 * @param coordinate - Index of the coordinate, from 0.
 * @throws When the seed describes no run for this coordinate.
 */
export function completedRun(configuration: ScanConfigCase, coordinate = 0): ScanConfigCompleted {
  const run = configuration.expect.completed?.[coordinate];
  if (!run) {
    throw new Error(`"${configuration.name}" names no run for coordinate ${coordinate + 1}.`);
  }
  return run;
}

/**
 * The function a spec must call to check each circuit expectation.
 *
 * The shared campaign steps do not check these fields, because they need the circuit's own pages. A
 * unit test uses this map to find fields that a seed sets but no spec checks.
 */
export const CIRCUIT_EXPECTATION_READERS = {
  populations: 'expectedPopulations',
  populationNames: 'expectedPopulationNames',
  provenance: 'checkProvenance',
} as const;

type CircuitExpectation = keyof typeof CIRCUIT_EXPECTATION_READERS;

/**
 * Returns the expected number of nodes per population type for one coordinate's circuit.
 *
 * @throws When the seed gives none.
 */
export function expectedPopulations(
  configuration: ScanConfigCase,
  coordinate = 0
): Record<string, number> {
  const { populations } = completedRun(configuration, coordinate);
  if (!populations) throw new Error(`"${configuration.name}" names no populations to count.`);
  return populations;
}

/**
 * Returns the expected names of all populations in one coordinate's circuit.
 *
 * @throws When the seed gives none.
 */
export function expectedPopulationNames(configuration: ScanConfigCase, coordinate = 0): string[] {
  const { populationNames } = completedRun(configuration, coordinate);
  if (!populationNames) {
    throw new Error(`"${configuration.name}" names no populations to look for.`);
  }
  return populationNames;
}

/**
 * Lists the circuit expectations that a seed sets but no spec reads, as `<case>: <field>`.
 *
 * @param specSources - Source code of the specs next to the seed.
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
