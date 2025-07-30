import type { ApiProject } from "./api/Project";

/**
 * The Project object (frontend model)
 */
export class Project {
  readonly id: number;
  createdAt: Date;
  name: string;

  constructor(apiObject: ApiProject) {
    this.id = apiObject.project_id;
    this.createdAt = new Date(apiObject.created_at);
    this.name = apiObject.name;
  }

  /**
   * Convert the Project object back to an API object
   */
  toApiObject(): ApiProject {
    return {
      project_id: this.id,
      created_at: this.createdAt.toISOString(),
      name: this.name,
    };
  }
}
