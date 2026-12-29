import * as fs from 'node:fs';
import * as path from 'node:path';

import { VirtualLabApi } from '@api/virtual-lab';

import { RUN_DIR } from './env';
import { log } from './logger';
import { accessToken } from './token';

type OnboardingLab = {
  labId: string;
  /** True when this run created the lab. Only such labs may be deleted. */
  createdByRun: boolean;
  projectIds: string[];
};

type OnboardingResources = {
  labs: OnboardingLab[];
};

/** The result of the onboarding teardown, with the number of projects and labs it removed. */
export type OnboardingTeardown = {
  removed: 'ok' | 'failed';
  projects: number;
  labs: number;
};

/** Path of the manifest: the file that lists the labs and projects the onboarding user created. */
export const onboardingResourcesPath = path.join(RUN_DIR, 'onboarding-resources.json');

function emptyResources(): OnboardingResources {
  return { labs: [] };
}

function readResources(): OnboardingResources {
  if (!fs.existsSync(onboardingResourcesPath)) return emptyResources();

  const parsed = JSON.parse(
    fs.readFileSync(onboardingResourcesPath, 'utf8')
  ) as Partial<OnboardingResources>;
  return {
    labs: (parsed.labs ?? []).map((lab) => ({
      labId: lab.labId,
      createdByRun: Boolean(lab.createdByRun),
      projectIds: [...new Set(lab.projectIds ?? [])],
    })),
  };
}

async function writeResources(resources: OnboardingResources): Promise<void> {
  fs.mkdirSync(RUN_DIR, { recursive: true });
  await Bun.write(onboardingResourcesPath, `${JSON.stringify(resources, null, 2)}\n`);
}

/**
 * Adds a lab to the manifest. Call it before recording the projects inside that lab.
 *
 * @param createdByRun - True when this run created the lab, so the teardown may delete it.
 */
export async function trackOnboardingLab(labId: string, createdByRun: boolean): Promise<void> {
  const resources = readResources();
  const existing = resources.labs.find((lab) => lab.labId === labId);

  if (existing) {
    existing.createdByRun ||= createdByRun;
  } else {
    resources.labs.push({ labId, createdByRun, projectIds: [] });
  }

  await writeResources(resources);
}

/**
 * Adds a project to the manifest, so the teardown deletes it.
 *
 * Pass only ids of projects the onboarding user created in this run. A lab that is not in the
 * manifest yet is added as not created by this run.
 */
export async function trackOnboardingProject(labId: string, projectId: string): Promise<void> {
  const resources = readResources();
  const lab = resources.labs.find((item) => item.labId === labId);

  if (lab) {
    if (!lab.projectIds.includes(projectId)) lab.projectIds.push(projectId);
  } else {
    resources.labs.push({
      labId,
      createdByRun: false,
      projectIds: [projectId],
    });
  }

  await writeResources(resources);
}

/** Returns the project's credits to the lab and deletes it. Returns false when that fails. */
async function removeProject(
  api: VirtualLabApi,
  labId: string,
  projectId: string
): Promise<boolean> {
  try {
    const balance = await api.projectBalance(labId, projectId).catch(() => undefined);
    if (balance && balance.balance > 0) {
      await api.reverseBudget(labId, projectId, balance.balance);
    }

    await api.deleteProject(labId, projectId);
    log.info({ lab: labId, project: projectId }, 'removed onboarding project');
    return true;
  } catch (cause) {
    log.error(
      { lab: labId, project: projectId, reason: String(cause) },
      'could not remove onboarding project'
    );
    return false;
  }
}

/**
 * Deletes the projects and labs listed in this run's manifest, and nothing else.
 *
 * A lab that existed before the run is kept. A lab this run created is deleted only when its
 * recorded projects are gone and the API shows no other project in it. What could not be deleted
 * stays in the manifest.
 *
 * @returns The result, or `undefined` when there is no manifest.
 */
export async function teardownOnboardingWorkspace(): Promise<OnboardingTeardown | undefined> {
  if (!fs.existsSync(onboardingResourcesPath)) return undefined;

  const resources = readResources();
  const api = new VirtualLabApi(await accessToken('onboarding'));
  let failed = false;
  let projects = 0;
  let labs = 0;
  const remaining: OnboardingResources = { labs: [] };

  for (const lab of resources.labs) {
    const remainingProjects: string[] = [];

    for (const projectId of lab.projectIds) {
      const removed = await removeProject(api, lab.labId, projectId);
      if (removed) projects += 1;
      else {
        failed = true;
        remainingProjects.push(projectId);
      }
    }

    if (lab.createdByRun && remainingProjects.length === 0) {
      try {
        const otherProjects = await api.listProjects(lab.labId);
        if (otherProjects.length > 0) {
          failed = true;
          log.error(
            {
              lab: lab.labId,
              projects: otherProjects.map((project) => project.id),
            },
            'kept run-created onboarding lab because it contains an untracked project'
          );
          remaining.labs.push({ ...lab, projectIds: [] });
          continue;
        }

        await api.deleteLab(lab.labId);
        labs += 1;
        log.info({ lab: lab.labId }, 'removed onboarding virtual lab');
        continue;
      } catch (cause) {
        failed = true;
        log.error({ lab: lab.labId, reason: String(cause) }, 'could not remove onboarding lab');
      }
    }

    if (remainingProjects.length > 0 || lab.createdByRun) {
      remaining.labs.push({ ...lab, projectIds: remainingProjects });
    }
  }

  if (remaining.labs.length === 0) fs.rmSync(onboardingResourcesPath, { force: true });
  else await writeResources(remaining);

  return { removed: failed ? 'failed' : 'ok', projects, labs };
}
