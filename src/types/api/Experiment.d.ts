import type { EncapsulatorName } from "../Enum";

/** The request/response object used when retrieving an experiment */
export interface ApiExperiment {
  experiment_id: number;
  created_at: string;
  project_id: number;
  name: string;
  encapsulator: EncapsulatorName;
}
