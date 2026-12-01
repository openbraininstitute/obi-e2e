import { expect, test } from 'bun:test';
import * as path from 'node:path';

import { cardCount, loadSeed, notDeployedHere, parseScanConfigFixture, seedFiles } from './index';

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
    selection: { mode: 'single', entities: ['a', 'b'] },
    cases: [{ name: 'one', config: { info: {} }, expect: { coordinateCount: 1 } }],
  };

  expect(() => parseScanConfigFixture(fixture, 'bad.json')).toThrow(/exactly one entity/);
});

test('a coordinate count below one is rejected', () => {
  const fixture = {
    name: 'no coordinates',
    activity: 'build',
    env: ['staging'],
    workflow: { label: 'Synaptome', type: 'build-synaptome-campaign' },
    schemaName: 'MEModelSynapticModelPlacementScanConfig',
    selection: { mode: 'single', entities: ['a'] },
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
    selection: { mode: 'single', entities: ['a'] },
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
    selection: { mode: 'single', entities: ['a'] },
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
    selection: { mode: 'single', entities: ['a'] },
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
    selection: { mode: 'single', entities: ['a'] },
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
    selection: { mode: 'single', entities: ['a'] },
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
    selection: { mode: 'single', entities: ['a'] },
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
