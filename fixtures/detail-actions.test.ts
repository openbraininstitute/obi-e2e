import { describe, expect, test } from 'bun:test';

import { detailActions } from './detail-actions';
import { ExtendedEntitiesTypeDict as Type } from './entity-types';

describe('detailActions', () => {
  test('offers Simulate on a single-neuron circuit only when it has models', () => {
    const withModels = detailActions(Type.SingleNeuronCircuit, {
      has_electrical_cell_models: true,
    });
    const without = detailActions(Type.SingleNeuronCircuit, {
      has_electrical_cell_models: false,
    });

    expect(withModels).toContain('simulate');
    expect(without).not.toContain('simulate');
    expect(withModels?.filter((id) => id !== 'simulate')).toEqual([...(without ?? [])]);
  });

  test('refuses a single-neuron circuit without the opened entity', () => {
    expect(() => detailActions(Type.SingleNeuronCircuit)).toThrow('pass the opened entity');
  });

  test('keeps the fixed list of a type that does not depend on the entity', () => {
    expect(detailActions(Type.Memodel)).toContain('simulate');
    expect(detailActions(Type.SingleNeuronCircuitSimulation)).toBeNull();
  });
});
