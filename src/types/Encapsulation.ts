import type { ApiEncapsulation } from "./api/Encapsulation";

/**
 * The Encapsulation object (frontend model)
 */
export class Encapsulation {
  readonly id: number;
  createdAt: Date;
  experimentId: number;
  name: string;
  algFlowRate: number;
  celFlowRate: number;
  cellBatch: string;
  chipSn: string;
  loadingDensity: number;
  matrix: string;
  median: number;
  sorFlowRate: number;
  voltage: number;

  constructor(apiObject: ApiEncapsulation) {
    this.id = apiObject.encapsulation_id;
    this.createdAt = new Date(apiObject.created_at);
    this.experimentId = apiObject.experiment_id;
    this.name = apiObject.name;
    this.algFlowRate = apiObject.alg_flow_rate;
    this.celFlowRate = apiObject.cel_flow_rate;
    this.cellBatch = apiObject.cell_batch;
    this.chipSn = apiObject.chip_sn;
    this.loadingDensity = apiObject.loading_density;
    this.matrix = apiObject.matrix;
    this.median = apiObject.median;
    this.sorFlowRate = apiObject.sor_flow_rate;
    this.voltage = apiObject.voltage;
  }

  /**
   * Convert the Encapsulation object back to an API object
   */
  toApiObject(): ApiEncapsulation {
    return {
      encapsulation_id: this.id,
      created_at: this.createdAt.toISOString(),
      experiment_id: this.experimentId,
      name: this.name,
      alg_flow_rate: this.algFlowRate,
      cel_flow_rate: this.celFlowRate,
      cell_batch: this.cellBatch,
      chip_sn: this.chipSn,
      loading_density: this.loadingDensity,
      matrix: this.matrix,
      median: this.median,
      sor_flow_rate: this.sorFlowRate,
      voltage: this.voltage,
    };
  }
}
