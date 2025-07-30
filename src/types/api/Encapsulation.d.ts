/** The request/response object used when retrieving an encapsulation */
export interface ApiEncapsulation {
  encapsulation_id: number;
  created_at: string;
  experiment_id: number;
  name: string;
  alg_flow_rate: number;
  cel_flow_rate: number;
  cell_batch: string;
  chip_sn: string;
  loading_density: number;
  matrix: string;
  median: number;
  sor_flow_rate: number;
  voltage: number;
}
