/** Builds the app paths the tests open. */
export const routes = {
  data: (labId: string, projectId: string) => `/app/virtual-lab/${labId}/${projectId}/data`,

  /** The Data page with all species shown. See `dataEntity` for why it sets `?s=all`. */
  dataAllSpecies: (labId: string, projectId: string) =>
    `/app/virtual-lab/${labId}/${projectId}/data?s=all`,

  /**
   * The listing of one data type, with all species shown.
   *
   * The app stores the selected species per user, so a parallel test can change it and leave this
   * listing empty. `?s=all` overrides the stored choice for this page load.
   */
  dataEntity: (labId: string, projectId: string, slug: string) =>
    `/app/virtual-lab/${labId}/${projectId}/data/browse/entity/${slug}?s=all`,

  workflows: (labId: string, projectId: string) =>
    `/app/virtual-lab/${labId}/${projectId}/workflows`,
};
