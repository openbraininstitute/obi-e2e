/**
 * Finds the mouse atlas of the current deployment and builds a URL that opens it.
 *
 * The app saves the chosen species and brain region per user, so the Data page can open on a
 * species without neuron counts. Ids in the URL take priority over that preference and do not
 * change it. Choosing in the selector would change it for the other tests.
 */

import { cellApiUrl } from '@fixtures/run/env';
import { accessToken } from '@fixtures/run/token';
import { SPECIES } from '@locators/atlas';

type MouseAtlas = { hierarchyId: string; regionId: string };

type Hierarchy = { id: string; species: { name: string } | null };

let resolving: Promise<MouseAtlas> | undefined;

async function read<T>(path: string): Promise<T> {
  const response = await fetch(`${cellApiUrl()}${path}`, {
    headers: { Authorization: `Bearer ${await accessToken('primary')}` },
  });

  if (!response.ok) {
    throw new Error(`Reading ${path} to find the mouse atlas: ${response.status}.`);
  }

  return response.json() as Promise<T>;
}

async function find(): Promise<MouseAtlas> {
  const hierarchies = await read<{ data: Hierarchy[] }>(
    '/entitycore/brain-region-hierarchy?page_size=100'
  );

  const mouse = hierarchies.data.find((one) => one.species?.name === SPECIES.Mouse);
  if (!mouse) {
    throw new Error(
      `This deployment has no "${SPECIES.Mouse}" brain region hierarchy, so the atlas ` +
        'scenario has nothing to open. It lists: ' +
        `${hierarchies.data.map((one) => one.species?.name ?? 'no species').join(', ')}.`
    );
  }

  const root = await read<{ id: string }>(
    `/entitycore/brain-region-hierarchy/${mouse.id}/hierarchy`
  );

  return { hierarchyId: mouse.id, regionId: root.id };
}

/**
 * Returns the ids of the mouse hierarchy and of its root brain region.
 *
 * They differ between deployments, so each worker reads them once from the API.
 *
 * @throws If the deployment has no mouse hierarchy, or the API returns an error.
 */
export function mouseAtlas(): Promise<MouseAtlas> {
  resolving ??= find();
  return resolving;
}

/** Returns the path that opens the Data page on the whole mouse brain. */
export async function mouseAtlasRoute(labId: string, projectId: string): Promise<string> {
  const { hierarchyId, regionId } = await mouseAtlas();
  return `/app/virtual-lab/${labId}/${projectId}/data?h_id=${hierarchyId}&br_id=${regionId}&s=focused`;
}
