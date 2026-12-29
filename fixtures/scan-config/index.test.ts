import { expect, test } from 'bun:test';
import * as fs from 'node:fs';
import * as path from 'node:path';

import {
  cardCount,
  completedRun,
  loadSeed,
  notDeployedHere,
  parseScanConfigFixture,
  type ScanConfigCase,
  seedFiles,
  unreadCircuitExpectations,
} from './index';

const A = { name: 'a', id: 'a-id' };
const B = { name: 'b', id: 'b-id' };

test('every scan-config fixture has a valid envelope', () => {
  const files = seedFiles();
  expect(files.length).toBeGreaterThan(0);

  for (const file of files) {
    const fixture = loadSeed(path.dirname(file), path.basename(file));
    expect(fixture.name).not.toBe('');
    expect(fixture.cases.length).toBeGreaterThan(0);

    for (const configuration of fixture.cases) {
      expect(configuration.name).not.toBe('');
      expect(configuration.expect.coordinateCount).toBeGreaterThan(0);
      expect(Object.keys(configuration.config).length).toBeGreaterThan(0);
    }
  }
});

test('a fixture naming an unknown activity is rejected', () => {
  expect(() => parseScanConfigFixture({ activity: 'imagine' }, 'bad.json')).toThrow(/activity/);
});

test('a single selection takes exactly one entity', () => {
  const fixture = {
    name: 'two entities, one slot',
    activity: 'build',
    env: ['staging'],
    workflow: { label: 'Synaptome', type: 'build-synaptome-campaign' },
    schemaName: 'MEModelSynapticModelPlacementScanConfig',
    selection: { mode: 'single', entities: [A, B] },
    cases: [{ name: 'one', config: { info: {} }, expect: { coordinateCount: 1 } }],
  };

  expect(() => parseScanConfigFixture(fixture, 'bad.json')).toThrow(/exactly one entity/);
});

/** Builds a seed that runs one workflow on several circuits, where a case can select its own. */
function seedWithCases(selection: unknown, cases: unknown[]) {
  return {
    name: 'one workflow, several circuits',
    activity: 'extract',
    env: ['staging'],
    workflow: { label: 'Circuit', type: 'circuit-extraction-campaign' },
    schemaName: 'CircuitExtractionScanConfig',
    selection,
    cases,
  };
}

const oneCase = { config: { info: {} }, expect: { coordinateCount: 1 } };

const NBS1 = { name: 'nbS1', id: 'nbs1-id' };
const NBS1_O1 = { name: 'nbS1-O1', id: 'nbs1-o1-id' };

test('a case picks the entity it names, and the others the seed one', () => {
  const fixture = parseScanConfigFixture(
    seedWithCases({ mode: 'single', scope: 'public', entities: [NBS1] }, [
      { name: 'the seed circuit', ...oneCase },
      { name: 'another circuit', entity: NBS1_O1, ...oneCase },
    ]),
    'seed.json'
  );

  expect(fixture.cases.map((entry) => entry.selection)).toEqual([
    { mode: 'single', scope: 'public', entities: [NBS1] },
    { mode: 'single', scope: 'public', entities: [NBS1_O1] },
  ]);
  // The form-only test still uses the seed's own selection.
  expect(fixture.selection).toEqual({ mode: 'single', scope: 'public', entities: [NBS1] });
});

test('a case names its own entity only in place of a single pick', () => {
  for (const selection of [{ mode: 'none' }, { mode: 'multiple', entities: [A, B] }]) {
    const fixture = seedWithCases(selection, [{ name: 'one', entity: NBS1, ...oneCase }]);
    expect(() => parseScanConfigFixture(fixture, 'bad.json')).toThrow(/entity replaces a single/);
  }
});

test('a blank case entity name is rejected', () => {
  const fixture = seedWithCases({ mode: 'single', entities: [A] }, [
    { name: 'one', entity: { name: ' ', id: 'x' }, ...oneCase },
  ]);
  expect(() => parseScanConfigFixture(fixture, 'bad.json')).toThrow(/cases\[0\]\.entity\.name/);
});

test('an entity named without its id is rejected', () => {
  for (const entity of ['nbS1', { name: 'nbS1' }]) {
    const fixture = seedWithCases({ mode: 'single', entities: [entity] }, [
      { name: 'one', ...oneCase },
    ]);
    expect(() => parseScanConfigFixture(fixture, 'bad.json')).toThrow(/entities\[0\]/);
  }
});

test('an entity the run registers, picked from the project, goes without an id', () => {
  const fixture = parseScanConfigFixture(
    seedWithCases({ mode: 'single', scope: 'project', entities: [{ name: 'built' }] }, [
      { name: 'one', ...oneCase },
    ]),
    'seed.json'
  );
  expect(fixture.selection).toEqual({
    mode: 'single',
    scope: 'project',
    entities: [{ name: 'built' }],
  });
});

test("an id given per deployment resolves to this deployment's", () => {
  const seed = seedWithCases(
    { mode: 'single', entities: [{ name: 'nbS1', id: { staging: 's-id', production: 'p-id' } }] },
    [{ name: 'one', ...oneCase }]
  );
  const declared = process.env.E2E_ENV;
  try {
    for (const [env, id] of [
      ['staging', 's-id'],
      ['production', 'p-id'],
    ]) {
      process.env.E2E_ENV = env;
      expect(parseScanConfigFixture(seed, 'seed.json').selection).toEqual({
        mode: 'single',
        entities: [{ name: 'nbS1', id }],
      });
    }
  } finally {
    if (declared === undefined) delete process.env.E2E_ENV;
    else process.env.E2E_ENV = declared;
  }
});

test('an id given per deployment names both', () => {
  const fixture = seedWithCases(
    { mode: 'single', entities: [{ name: 'nbS1', id: { staging: 's-id' } }] },
    [{ name: 'one', ...oneCase }]
  );
  expect(() => parseScanConfigFixture(fixture, 'bad.json')).toThrow(/id\.production/);
});

test('a coordinate count below one is rejected', () => {
  const fixture = {
    name: 'no coordinates',
    activity: 'build',
    env: ['staging'],
    workflow: { label: 'Synaptome', type: 'build-synaptome-campaign' },
    schemaName: 'MEModelSynapticModelPlacementScanConfig',
    selection: { mode: 'single', entities: [A] },
    cases: [{ name: 'none', config: { info: {} }, expect: { coordinateCount: 0 } }],
  };

  expect(() => parseScanConfigFixture(fixture, 'bad.json')).toThrow(/coordinateCount/);
});

test('a fixture still using a single config is rejected with a pointer', () => {
  const fixture = {
    name: 'the old shape',
    activity: 'build',
    env: ['staging'],
    workflow: { label: 'Synaptome', type: 'build-synaptome-campaign' },
    schemaName: 'MEModelSynapticModelPlacementScanConfig',
    selection: { mode: 'single', entities: [A] },
    config: { info: {} },
    cases: [{ name: 'one', config: { info: {} }, expect: { coordinateCount: 1 } }],
  };

  expect(() => parseScanConfigFixture(fixture, 'old.json')).toThrow(/config moved inside cases/);
});

test('a fixture that declares no env at all is rejected', () => {
  const fixture = {
    name: 'nowhere',
    activity: 'build',
    workflow: { label: 'Synaptome', type: 'build-synaptome-campaign' },
    schemaName: 'MEModelSynapticModelPlacementScanConfig',
    selection: { mode: 'single', entities: [A] },
    cases: [{ name: 'one', config: { info: {} }, expect: { coordinateCount: 1 } }],
  };

  expect(() => parseScanConfigFixture(fixture, 'bad.json')).toThrow(/env must be a list/);
});

test('an empty env is allowed, and means the fixture runs nowhere', () => {
  const fixture = {
    name: 'not ready',
    activity: 'build',
    env: [],
    workflow: { label: 'Synaptome', type: 'build-synaptome-campaign' },
    schemaName: 'MEModelSynapticModelPlacementScanConfig',
    selection: { mode: 'single', entities: [A] },
    cases: [{ name: 'one', config: { info: {} }, expect: { coordinateCount: 1 } }],
  };

  const parsed = parseScanConfigFixture(fixture, 'ok.json');
  expect(parsed.env).toEqual([]);
  expect(notDeployedHere(parsed)).toContain('no deployment yet');
});

test('a fixture naming a deployment that does not exist is rejected', () => {
  const fixture = {
    name: 'somewhere else',
    activity: 'build',
    env: ['staging', 'sandbox'],
    workflow: { label: 'Synaptome', type: 'build-synaptome-campaign' },
    schemaName: 'MEModelSynapticModelPlacementScanConfig',
    selection: { mode: 'single', entities: [A] },
    cases: [{ name: 'one', config: { info: {} }, expect: { coordinateCount: 1 } }],
  };

  expect(() => parseScanConfigFixture(fixture, 'bad.json')).toThrow(/env\[1\]/);
});

function fixtureWithCompleted(completed: unknown) {
  return {
    name: 'one shape for every view',
    activity: 'build',
    env: ['staging'],
    workflow: { label: 'Synaptome', type: 'build-synaptome-campaign' },
    schemaName: 'MEModelSynapticModelPlacementScanConfig',
    selection: { mode: 'single', entities: [A] },
    cases: [{ name: 'one', config: { info: {} }, expect: { coordinateCount: 1, completed } }],
  };
}

test('a view is either the text a pane shows or the properties a card reads out', () => {
  const parsed = parseScanConfigFixture(
    fixtureWithCompleted({
      inputs: [],
      outputs: ['spikes.h5', 'E2E synaptome build'],
      views: {
        'spikes.h5': ['PopulationAll'],
        'E2E synaptome build': { 'Number of synapses': '1' },
      },
    }),
    'ok.json'
  );

  const views = parsed.cases[0]?.expect.completed?.[0]?.views;
  expect(views?.['spikes.h5']).toEqual(['PopulationAll']);
  expect(views?.['E2E synaptome build']).toEqual({ 'Number of synapses': '1' });
});

test('a card view with no properties is rejected', () => {
  expect(() =>
    parseScanConfigFixture(
      fixtureWithCompleted({ inputs: [], outputs: ['built'], views: { built: {} } }),
      'bad.json'
    )
  ).toThrow(/at least one property/);
});

test('a fixture still naming a built entity is rejected with a pointer', () => {
  const fixture = {
    name: 'the old shape',
    activity: 'build',
    env: ['staging'],
    workflow: { label: 'Synaptome', type: 'build-synaptome-campaign' },
    schemaName: 'MEModelSynapticModelPlacementScanConfig',
    selection: { mode: 'single', entities: [A] },
    cases: [
      {
        name: 'one',
        config: { info: {} },
        expect: { coordinateCount: 1, built: { name: 'x', properties: { Scale: 'Single' } } },
      },
    ],
  };

  expect(() => parseScanConfigFixture(fixture, 'old.json')).toThrow(/built moved into/);
});

test('a case can mark itself slow', () => {
  const fixture = fixtureWithCompleted({ inputs: [], outputs: [] });
  const parsed = parseScanConfigFixture(
    { ...fixture, cases: [{ ...fixture.cases[0], slow: true }] },
    'ok.json'
  );

  expect(parsed.cases[0]?.slow).toBe(true);
});

test('a slow flag that is not a boolean is rejected', () => {
  const fixture = fixtureWithCompleted({ inputs: [], outputs: [] });

  expect(() =>
    parseScanConfigFixture(
      { ...fixture, cases: [{ ...fixture.cases[0], slow: 'yes' }] },
      'bad.json'
    )
  ).toThrow(/slow must be true or false/);
});

test('a completed run can name the minutes it is given', () => {
  const parsed = parseScanConfigFixture(
    fixtureWithCompleted({ inputs: [], outputs: [], within: 30 }),
    'ok.json'
  );

  expect(parsed.cases[0]?.expect.completed?.[0]?.within).toBe(30);
});

test('a budget that is not a positive number of minutes is rejected', () => {
  expect(() =>
    parseScanConfigFixture(fixtureWithCompleted({ inputs: [], outputs: [], within: 0 }), 'bad.json')
  ).toThrow(/within must be the number of minutes/);
});

function fixtureExpecting(expected: Record<string, unknown>) {
  const fixture = fixtureWithCompleted(undefined);
  const [first] = fixture.cases;
  return { ...fixture, cases: [{ ...first, expect: { coordinateCount: 1, ...expected } }] };
}

test('a case can expect its launch to be refused, naming what the notice says', () => {
  const parsed = parseScanConfigFixture(
    fixtureExpecting({ refused: 'Extract fewer neurons' }),
    'ok.json'
  );
  expect(parsed.cases[0]?.expect.refused).toBe('Extract fewer neurons');
});

test('a refused launch with no words to look for is rejected', () => {
  expect(() => parseScanConfigFixture(fixtureExpecting({ refused: ' ' }), 'bad.json')).toThrow(
    /refused must be the words the refusal notice holds/
  );
});

test('a refused launch cannot also expect a completed run', () => {
  expect(() =>
    parseScanConfigFixture(
      fixtureExpecting({
        refused: 'Extract fewer neurons',
        completed: { inputs: [], outputs: [] },
      }),
      'bad.json'
    )
  ).toThrow(/cannot expect a completed run when its launch is refused/);
});

test('a card count is read from the seed, whatever groups its digits', () => {
  const parsed = parseScanConfigFixture(
    fixtureWithCompleted({
      inputs: [],
      outputs: ['circuit'],
      views: { circuit: { 'Number of neurons': "30'190", Scale: 'Microcircuit' } },
    }),
    'ok.json'
  );
  const [configuration] = parsed.cases;
  if (!configuration) throw new Error('the fixture holds no case');
  expect(cardCount(configuration, 'Number of neurons')).toBe(30_190);
  expect(() => cardCount(configuration, 'Number of synapses')).toThrow(
    /names no "Number of synapses"/
  );
  expect(() => cardCount(configuration, 'Scale')).toThrow(/which is no count/);
});

test('a completed run can name the nodes of each population type', () => {
  const parsed = parseScanConfigFixture(
    fixtureWithCompleted({ inputs: [], outputs: [], populations: { point_process: 20 } }),
    'ok.json'
  );
  expect(parsed.cases[0]?.expect.completed?.[0]?.populations).toEqual({ point_process: 20 });
});

test('a population with no nodes, or none at all, is rejected', () => {
  for (const populations of [{}, { point_process: 0 }, { point_process: '20' }]) {
    expect(() =>
      parseScanConfigFixture(
        fixtureWithCompleted({ inputs: [], outputs: [], populations }),
        'bad.json'
      )
    ).toThrow(/populations must map each population type to the nodes it holds/);
  }
});

test('a completed run can list its populations by name', () => {
  const parsed = parseScanConfigFixture(
    fixtureWithCompleted({
      inputs: [],
      outputs: [],
      populationNames: ['S1nonbarrel_neurons', 'VPM'],
    }),
    'ok.json'
  );
  expect(parsed.cases[0]?.expect.completed?.[0]?.populationNames).toEqual([
    'S1nonbarrel_neurons',
    'VPM',
  ]);
});

test('an empty population list, or one holding a blank name, is rejected', () => {
  for (const populationNames of [[], ['VPM', ' '], 'VPM']) {
    expect(() =>
      parseScanConfigFixture(
        fixtureWithCompleted({ inputs: [], outputs: [], populationNames }),
        'bad.json'
      )
    ).toThrow(/populationNames must list every population the circuit holds, by name/);
  }
});

function fixtureWithCoordinates(count: number, completed: unknown) {
  const fixture = fixtureWithCompleted(completed);
  const [first] = fixture.cases;
  return { ...fixture, cases: [{ ...first, expect: { coordinateCount: count, completed } }] };
}

test('a scan names what each of its coordinates completes, in order', () => {
  const parsed = parseScanConfigFixture(
    fixtureWithCoordinates(2, [
      { inputs: [], outputs: ['half'] },
      { inputs: [], outputs: ['whole'] },
    ]),
    'ok.json'
  );
  expect(parsed.cases[0]?.expect.completed?.map((coordinate) => coordinate.outputs)).toEqual([
    ['half'],
    ['whole'],
  ]);
});

test('one completed run is the first coordinate, whatever the grid holds', () => {
  const parsed = parseScanConfigFixture(
    fixtureWithCoordinates(2, { inputs: [], outputs: ['half'] }),
    'ok.json'
  );
  expect(parsed.cases[0]?.expect.completed).toHaveLength(1);
});

test('a list naming another number of coordinates than the grid holds is rejected', () => {
  expect(() =>
    parseScanConfigFixture(fixtureWithCoordinates(2, [{ inputs: [], outputs: [] }]), 'bad.json')
  ).toThrow(/lists 1 coordinates; name one entry for each of the 2/);
});

test('a completed run can name the root and the parent of what it registered', () => {
  const parsed = parseScanConfigFixture(
    fixtureWithCompleted({
      inputs: [],
      outputs: [],
      provenance: { root: 'nbS1', parent: 'nbS1-O1' },
    }),
    'ok.json'
  );
  expect(parsed.cases[0]?.expect.completed?.[0]?.provenance).toEqual({
    root: 'nbS1',
    parent: 'nbS1-O1',
  });
});

test('a provenance missing its root or its parent is rejected', () => {
  for (const provenance of [{ root: 'nbS1' }, { root: 'nbS1', parent: ' ' }, 'nbS1']) {
    expect(() =>
      parseScanConfigFixture(
        fixtureWithCompleted({ inputs: [], outputs: [], provenance }),
        'bad.json'
      )
    ).toThrow(/provenance must name the circuit's "root" and its "parent"/);
  }
});

test('a cost must be the whole number of credits the dialog prints', () => {
  for (const cost of [-5, 2.5, '5']) {
    expect(() => parseScanConfigFixture(fixtureExpecting({ cost }), 'bad.json')).toThrow(
      /cost must be the whole number of credits/
    );
  }
});

test('a case that never launches names neither a cost nor a refusal', () => {
  const fixture = fixtureExpecting({ cost: 5 });
  const [first] = fixture.cases;
  expect(() =>
    parseScanConfigFixture({ ...fixture, cases: [{ ...first, launch: false }] }, 'bad.json')
  ).toThrow(/cannot expect a launch cost when it never launches/);
  const refused = fixtureExpecting({ refused: 'Extract fewer neurons' });
  const [one] = refused.cases;
  expect(() =>
    parseScanConfigFixture({ ...refused, cases: [{ ...one, launch: false }] }, 'bad.json')
  ).toThrow(/cannot expect a refused launch when it never launches/);
});

test('a cost for a workflow that shows no cost to confirm is rejected', () => {
  const fixture = fixtureExpecting({ cost: 5 });
  expect(() =>
    parseScanConfigFixture(
      { ...fixture, workflow: { ...fixture.workflow, confirmsCost: false } },
      'bad.json'
    )
  ).toThrow(/cases\[0\]\.expect\.cost names a cost, but this workflow shows no cost to confirm/);
});

test('a completed run of null is rejected', () => {
  expect(() => parseScanConfigFixture(fixtureExpecting({ completed: null }), 'bad.json')).toThrow(
    /completed must be an object with "inputs" and "outputs"/
  );
});

test('each coordinate of a scan is read on its own', () => {
  const parsed = parseScanConfigFixture(
    fixtureWithCoordinates(2, [
      { inputs: [], outputs: ['half'], views: { half: { 'Number of neurons': '4' } } },
      { inputs: [], outputs: ['whole'], views: { whole: { 'Number of neurons': '8' } } },
    ]),
    'ok.json'
  );
  const [configuration] = parsed.cases;
  if (!configuration) throw new Error('the fixture holds no case');
  expect(completedRun(configuration).outputs).toEqual(['half']);
  expect(completedRun(configuration, 1).outputs).toEqual(['whole']);
  expect(() => completedRun(configuration, 2)).toThrow(/names no run for coordinate 3/);
  expect(cardCount(configuration, 'Number of neurons')).toBe(4);
  expect(cardCount(configuration, 'Number of neurons', 1)).toBe(8);
});

test('a card value that is blank or no number is no count', () => {
  // Built by hand, because the parser refuses a blank value. `cardCount` is exported, so it must
  // also refuse one: `Number('')` is 0.
  for (const shown of ['', '—']) {
    const configuration: ScanConfigCase = {
      name: 'one',
      selection: { mode: 'none' },
      config: { info: {} },
      expect: {
        coordinateCount: 1,
        completed: [{ inputs: [], outputs: ['c'], views: { c: { 'Number of neurons': shown } } }],
      },
    };
    expect(() => cardCount(configuration, 'Number of neurons')).toThrow(/which is no count/);
  }
});

/** Reads the source of every spec in the seed's folder. */
function specsBeside(seedFile: string): string[] {
  const dir = path.dirname(seedFile);
  return fs
    .readdirSync(dir)
    .filter((name) => name.endsWith('.spec.ts'))
    .map((name) => fs.readFileSync(path.join(dir, name), 'utf8'));
}

test('every circuit expectation a seed names is read by a spec beside it', () => {
  const unread = seedFiles().flatMap((file) =>
    unreadCircuitExpectations(
      loadSeed(path.dirname(file), path.basename(file)),
      specsBeside(file)
    ).map((entry) => `${path.relative(process.cwd(), file)}: ${entry}`)
  );
  expect(unread).toEqual([]);
});

test('a circuit expectation no spec reads is reported, case by case', () => {
  const fixture = parseScanConfigFixture(
    fixtureWithCompleted({
      inputs: [],
      outputs: [],
      provenance: { root: 'nbS1', parent: 'nbS1-O1' },
      populationNames: ['VPM'],
    }),
    'ok.json'
  );
  expect(unreadCircuitExpectations(fixture, ['await runCampaign(page, fixture, run);'])).toEqual([
    'one: populationNames',
    'one: provenance',
  ]);
  expect(
    unreadCircuitExpectations(fixture, [
      'expectedPopulationNames(configuration);',
      'await checkProvenance(page, run);',
    ])
  ).toEqual([]);
});
