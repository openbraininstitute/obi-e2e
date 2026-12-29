import { cellApiUrl } from '@fixtures/run/env';

/** A backend service that the suite checks. */
export type Service = {
  key: string;
  label: string;
  envVar: string;
  baseUrl: string;
  healthUrl: string;
  versionUrl?: string;
  /**
   * Public GitHub repository whose tag of this version gives the release day.
   *
   * Set only where the version does not hold the day: entitycore `2026.12.7` was released on
   * 23 December.
   */
  repo?: string;
  /** True when the service is reachable only from inside the VPC, so it cannot be checked. */
  vpcOnly: boolean;
};

type Definition = {
  key: string;
  label: string;
  envVar: string;
  path: string;
  health?: string;
  version?: string;
  repo?: string;
  vpcOnly?: boolean;
  healthBase?: (baseUrl: string) => string;
};

const DEFINITIONS: Definition[] = [
  {
    key: 'entitycore',
    label: 'Entity core',
    envVar: 'ENTITY_CORE_URL',
    path: '/entitycore',
    version: '/version',
    repo: 'openbraininstitute/entitycore',
  },
  {
    key: 'virtual-lab',
    label: 'Virtual lab manager',
    envVar: 'VIRTUAL_LAB_API_URL',
    path: '/virtual-lab-manager',
    version: '/version',
  },
  {
    key: 'obi-one',
    label: 'OBI One',
    envVar: 'OBI_ONE_URL',
    path: '/obi-one',
    version: '/version',
    repo: 'openbraininstitute/obi-one',
  },
  {
    key: 'circuit',
    label: 'Circuit',
    envVar: 'CELL_API_URL',
    path: '/circuit',
    version: '/version',
    repo: 'openbraininstitute/sonata-cell-position',
  },
  {
    key: 'notebook',
    label: 'Notebook service',
    envVar: 'NOTEBOOK_API_URL',
    path: '/notebook_service',
    version: '/version',
  },
  {
    key: 'thumbnail',
    label: 'Thumbnail generation',
    envVar: 'THUMBNAIL_API_URL',
    path: '/thumbnail-generation',
    version: '/version',
  },
  {
    key: 'simulator',
    label: 'Small scale simulator',
    envVar: 'SMALL_SCALE_SIMULATOR_URL',
    path: '/small-scale-simulator',
    version: '/version',
  },
  {
    key: 'ai-agent',
    label: 'AI agent',
    envVar: 'AI_AGENT_URL',
    path: '/agent-ts/api',
    health: '/healthz',
    version: '/version',
  },
  {
    key: 'auth-manager',
    label: 'Auth manager',
    envVar: 'AUTH_MANAGER_URL',
    path: '/auth-manager/v1',
    version: '/version',
    healthBase: (baseUrl) => baseUrl.replace(/\/v\d+$/, ''),
  },
  {
    key: 'logbook',
    label: 'Logbook',
    envVar: 'LOGBOOK_URL',
    path: '/logbook',
    health: '/healthz',
    version: '/version',
  },
  {
    key: 'launch-system',
    label: 'Launch system',
    envVar: 'LAUNCH_SYSTEM_URL',
    path: '/launch-system',
    vpcOnly: true,
  },
];

/**
 * Lists every service. Its base URL comes from its environment variable, or else the deployment.
 */
export function services(): Service[] {
  const apiUrl = cellApiUrl();

  return DEFINITIONS.map((definition) => {
    const fallback = `${apiUrl}${definition.path}`;
    const baseUrl = (process.env[definition.envVar] ?? fallback).replace(/\/$/, '');
    const healthBase = definition.healthBase ? definition.healthBase(baseUrl) : baseUrl;

    return {
      key: definition.key,
      label: definition.label,
      envVar: definition.envVar,
      baseUrl,
      healthUrl: `${healthBase}${definition.health ?? '/health'}`,
      versionUrl: definition.version ? `${healthBase}${definition.version}` : undefined,
      repo: definition.repo,
      vpcOnly: definition.vpcOnly ?? false,
    };
  });
}

/** Lists the services that are reachable from outside the VPC. */
export function checkableServices(): Service[] {
  return services().filter((service) => !service.vpcOnly);
}
