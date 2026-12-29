/** Health checks for the backend services. */

import { Result } from 'better-result';

import { describe, type RequestError } from './errors';
import { request, requestJson } from './http';
import { checkableServices, type Service } from './services';

/** The result of one service's health check. `problem` is set when it is not healthy. */
export type ServiceStatus = {
  service: Service;
  healthy: boolean;
  version?: string;
  /** The day this version was released, as `2026-12-23`. Unset when nothing gives it. */
  released?: string;
  problem?: string;
};

type VersionFields = { version?: string; app_version?: string; app_name?: string };
type VersionPayload = VersionFields & { data?: VersionFields };

async function readVersion(url: string): Promise<string | undefined> {
  const payload = await requestJson<VersionPayload>(url);
  if (Result.isError(payload)) return undefined;
  const fields = payload.value.data ?? payload.value;
  return fields.version ?? fields.app_version;
}

/** Matches a version that starts with its release day, such as `2026.12.11.1` or `2026.12.11-1`. */
const DAY_IN_VERSION = /^(\d{4})\.(\d{1,2})\.(\d{1,2})[.-]\d+$/;

/**
 * Returns the day a version was released, as `2026-12-23`.
 *
 * It is only shown in the report, so a failed lookup returns undefined and never fails the check.
 */
export async function releaseDay(
  service: Pick<Service, 'repo'>,
  version: string
): Promise<string | undefined> {
  if (service.repo) {
    // GitHub allows 60 requests an hour without a token, shared by everyone on a CI runner's IP.
    const token = process.env.GITHUB_TOKEN;
    const commit = await requestJson<{ commit?: { committer?: { date?: string } } }>(
      `https://api.github.com/repos/${service.repo}/commits/${encodeURIComponent(version)}`,
      { timeoutMs: 5_000, headers: token ? { Authorization: `Bearer ${token}` } : {} }
    );
    return Result.isError(commit) ? undefined : commit.value.commit?.committer?.date?.slice(0, 10);
  }

  const [, year, month, day] = DAY_IN_VERSION.exec(version) ?? [];
  return year && month && day
    ? `${year}-${month.padStart(2, '0')}-${day.padStart(2, '0')}`
    : undefined;
}

/** Calls a service's health URL and, when the service is healthy, reads its version. */
export async function checkService(service: Service): Promise<ServiceStatus> {
  const health = await request(service.healthUrl);

  if (Result.isError(health)) {
    return { service, healthy: false, problem: describe(health.error as RequestError) };
  }

  // Logbook also sends its version in a header. Use it when the version URL gives none.
  const fromBody = service.versionUrl ? await readVersion(service.versionUrl) : undefined;
  const version = fromBody ?? health.value.headers.get('x-server-version') ?? undefined;
  return {
    service,
    healthy: true,
    version,
    released: version && (await releaseDay(service, version)),
  };
}

/** Checks all services that are reachable from outside the VPC, in parallel. */
export function checkAllServices(): Promise<ServiceStatus[]> {
  return Promise.all(checkableServices().map(checkService));
}

/** Formats the statuses as aligned lines for the console. */
export function formatStatusTable(statuses: ServiceStatus[]): string {
  const width = Math.max(...statuses.map((s) => s.service.label.length));

  return statuses
    .map((status) => {
      const name = status.service.label.padEnd(width);
      if (!status.healthy) return `  FAIL  ${name}  ${status.problem}`;
      return `  ok    ${name}  ${status.version ?? ''}`.trimEnd();
    })
    .join('\n');
}
