/** Client for the virtual lab manager API: labs, projects and credits. */

import { virtualLabApiUrl } from '@fixtures/run/env';
import { Result } from 'better-result';

import { describe, type RequestError } from './errors';
import { requestJson } from './http';

/** A virtual lab, as the API returns it. */
export type Lab = { id: string; name: string; created_at?: string };
/** A project inside a virtual lab, as the API returns it. */
export type Project = { id: string; name: string; created_at?: string };

/** Maximum number of projects in one lab. */
export const PROJECT_LIMIT = 40;

/** The product tours the app can show. Keep in sync with `OnboardingFeature` in core-web-app. */
export const TOURS = [
  'workspace-project',
  'workspace-data',
  'workspace-workflow',
  'simulation-spike-replay',
] as const;

/** Calls the virtual lab manager as the user who owns the token. A failed request throws. */
export class VirtualLabApi {
  constructor(
    private readonly token: string,
    private readonly baseUrl = virtualLabApiUrl()
  ) {}

  private async call<T>(path: string, init: RequestInit = {}): Promise<T> {
    const result = await requestJson<T>(`${this.baseUrl}${path}`, {
      ...init,
      headers: {
        Authorization: `Bearer ${this.token}`,
        ...(init.body === undefined ? {} : { 'Content-Type': 'application/json' }),
        ...init.headers,
      },
    });

    if (Result.isError(result)) {
      throw new Error(`${init.method ?? 'GET'} ${path}: ${describe(result.error as RequestError)}`);
    }

    return result.value;
  }

  /** Reads a list. The API returns it as `data` itself or under a named key of `data`. */
  private async list<T>(path: string): Promise<T[]> {
    const payload = await this.call<{ data?: unknown }>(path);
    const data = payload.data;
    if (Array.isArray(data)) return data as T[];

    for (const key of ['results', 'virtual_labs', 'projects']) {
      const value = (data as Record<string, unknown> | undefined)?.[key];
      if (Array.isArray(value)) return value as T[];
    }
    return [];
  }

  /** Lists all labs the user can access. */
  listLabs(): Promise<Lab[]> {
    return this.list<Lab>('/virtual-labs?scope=all');
  }

  /** Lists the projects of a lab. */
  listProjects(labId: string): Promise<Project[]> {
    return this.list<Project>(`/virtual-labs/${encodeURIComponent(labId)}/projects`);
  }

  /** Creates a lab and returns its id. */
  async createLab(name: string, description: string): Promise<string> {
    const payload = await this.call<{ data?: { virtual_lab?: Lab }; id?: string }>(
      '/virtual-labs',
      {
        method: 'POST',
        body: JSON.stringify({ name, description, entity: 'E2E Test Organization' }),
      }
    );
    const id = payload.data?.virtual_lab?.id ?? payload.id;
    if (!id) throw new Error('Created a lab but the response carried no id.');
    return id;
  }

  /** Creates a project in the lab and returns its id. */
  async createProject(labId: string, name: string, description: string): Promise<string> {
    const payload = await this.call<{ data?: { project?: Project }; id?: string }>(
      `/virtual-labs/${encodeURIComponent(labId)}/projects`,
      { method: 'POST', body: JSON.stringify({ name, description, include_members: [] }) }
    );
    const id = payload.data?.project?.id ?? payload.id;
    if (!id) throw new Error('Created a project but the response carried no id.');
    return id;
  }

  /** Deletes a project. */
  deleteProject(labId: string, projectId: string): Promise<unknown> {
    return this.call(
      `/virtual-labs/${encodeURIComponent(labId)}/projects/${encodeURIComponent(projectId)}`,
      { method: 'DELETE' }
    );
  }

  /** Deletes a lab. */
  deleteLab(labId: string): Promise<unknown> {
    return this.call(`/virtual-labs/${encodeURIComponent(labId)}`, { method: 'DELETE' });
  }

  /** Marks a tour as dismissed for this user, as its Skip button does. */
  dismissTour(tour: (typeof TOURS)[number]): Promise<unknown> {
    return this.call(`/users/preferences/onboarding/${encodeURIComponent(tour)}`, {
      method: 'PUT',
      body: JSON.stringify({ dismissed: true }),
    });
  }

  /** Parses a credit amount. Throws when it is not a number. */
  private static amount(value: unknown, at: string): number {
    const parsed = Number(value);
    if (!Number.isFinite(parsed)) {
      throw new Error(`${at}: expected a credit amount, got ${JSON.stringify(value)}`);
    }
    return parsed;
  }

  /** Reads the number of credits the lab holds. */
  async labBalance(labId: string): Promise<number> {
    const payload = await this.call<{ data?: { balance?: string } }>(
      `/virtual-labs/${encodeURIComponent(labId)}/accounting/balance`
    );
    return VirtualLabApi.amount(payload.data?.balance, 'the lab balance');
  }

  /** Reads the credits the project holds, and how many of them running work has reserved. */
  async projectBalance(
    labId: string,
    projectId: string
  ): Promise<{ balance: number; reservation: number }> {
    const payload = await this.call<{ data?: { balance?: string; reservation?: string } }>(
      `/virtual-labs/${encodeURIComponent(labId)}/projects/${encodeURIComponent(projectId)}/accounting/balance`
    );
    return {
      balance: VirtualLabApi.amount(payload.data?.balance, 'the project balance'),
      reservation: VirtualLabApi.amount(payload.data?.reservation ?? 0, 'the project reservation'),
    };
  }

  /** Moves credits from the lab into the project. */
  assignBudget(labId: string, projectId: string, amount: number): Promise<unknown> {
    return this.call(
      `/virtual-labs/${encodeURIComponent(labId)}/projects/${encodeURIComponent(projectId)}/accounting/budget/assign`,
      { method: 'POST', body: JSON.stringify({ amount }) }
    );
  }

  /** Moves credits from the project back to the lab. */
  reverseBudget(labId: string, projectId: string, amount: number): Promise<unknown> {
    return this.call(
      `/virtual-labs/${encodeURIComponent(labId)}/projects/${encodeURIComponent(projectId)}/accounting/budget/reverse`,
      { method: 'POST', body: JSON.stringify({ amount }) }
    );
  }

  /**
   * Finds a lab for the user: the one with this name, else their first lab, else a new one.
   *
   * @returns The lab id, and whether this call created the lab.
   */
  async ensureLab(name: string, description: string): Promise<{ id: string; created: boolean }> {
    const existing = await this.listLabs();
    const match = existing.find((lab) => lab.name === name) ?? existing[0];
    if (match) return { id: match.id, created: false };
    return { id: await this.createLab(name, description), created: true };
  }
}
