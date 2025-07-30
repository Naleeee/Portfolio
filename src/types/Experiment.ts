import type { ApiExperiment } from "./api/Experiment";
import type { EncapsulatorName } from "./Enum";

/**
 * The Experiment object (frontend model)
 */
export class Experiment {
  readonly id: number;
  createdAt: Date;
  projectId: number;
  name: string;
  encapsulator: EncapsulatorName;

  constructor(apiObject: ApiExperiment) {
    this.id = apiObject.experiment_id;
    this.createdAt = new Date(apiObject.created_at);
    this.projectId = apiObject.project_id;
    this.name = apiObject.name;
    this.encapsulator = apiObject.encapsulator;
  }

  /**
   * Convert the Experiment object back to an API object
   */
  toApiObject(): ApiExperiment {
    return {
      experiment_id: this.id,
      created_at: this.createdAt.toISOString(),
      project_id: this.projectId,
      name: this.name,
      encapsulator: this.encapsulator,
    };
  }
}
