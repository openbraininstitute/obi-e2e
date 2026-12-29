/** Reads single entities from entitycore. */

import { EntityTypeDict } from '@fixtures/entity-types';
import { cellApiUrl } from '@fixtures/run/env';
import { accessToken } from '@fixtures/run/token';
import { Result } from 'better-result';
import { kebabCase } from 'es-toolkit';

import { describe } from './errors';
import { requestJson } from './http';

/** A key of `EntityTypeDict`, such as `CellMorphology`. */
export type EntityTypeName = keyof typeof EntityTypeDict;

/**
 * Reads one entity by id, as the primary user.
 *
 * @throws When the request fails, for example because no entity has this id.
 */
export async function readEntity<T extends object>(type: EntityTypeName, id: string): Promise<T> {
  const url = `${cellApiUrl()}/entitycore/${kebabCase(EntityTypeDict[type])}/${id}`;

  const answer = await requestJson<T>(url, {
    headers: { Authorization: `Bearer ${await accessToken()}` },
  });

  if (Result.isError(answer)) {
    throw new Error(`No ${type} with id ${id}: ${describe(answer.error)}`);
  }

  return answer.value;
}

/**
 * Reads the name of the entity with this id.
 *
 * A fixture can give an id because several entities share a name. The app's pickers search by name,
 * so the id must first be turned into one.
 *
 * @throws When the request fails or the entity has no name.
 */
export async function entityName(type: EntityTypeName, id: string): Promise<string> {
  const { name } = await readEntity<{ name?: string }>(type, id);
  if (!name) throw new Error(`The ${type} ${id} has no name, so no picker can be searched for it.`);

  return name;
}
