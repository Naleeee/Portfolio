import type { AlgorithmName, CellularObjectType, MicroscopeSnName, SoftwareVersion } from "./Enum";

/** The type used on the row of the tables in the comparision table */
export type PivotRow = {
  metricName: string;
  [key: string]: string | number | null;
};

/** The properties of a chart */
export type ChartConfig = {
  key: string;
  chartTitle: string;
  xAxisLabel: string;
  yAxisLabel?: string;
  cumulative: boolean;
  filters: ChartFilter[];
  defaults: Record<string, number>;
};

/** The chart filter option object structure */
export type ChartFilter = {
  key: string;
  label: string;
  type: string;
  required: boolean;
};

export type LocationFiltersType = {
  projects: Array<string>;
  experiments: Array<string>;
  encapsulations: Array<string>;
  conditions: Array<string>;
};

export type RangeType = {
  minimum: number;
  maximum: number;
};

export type SpecFiltersType = {
  encapsulator: Array<string>;
  medium: Array<string>;
  chipType: Array<string>;
  chipDiameter: Array<string>;
  chipSn: string;
  chipRef: string;
  cellBatch: string;
  matrix: string;
  loadingDensity: RangeType | undefined;
  conditionType: Array<string>;
  algorithm: Array<string>;
  timePeriod: Array<string>;
};

export type Analysis = {
  name: string;
  condition_id: number;
  aggregate_ratio?: number;
  algorithm_name?: AlgorithmName;
  caps_nbr?: number;
  cyst_ratio?: number;
  date: string;
  empty_caps_ratio?: number;
  microscope_sn?: MicroscopeSnName;
  software_version?: SoftwareVersion;
};

export type Image = {
  name: string;
  caps_nbr?: number;
  empty_caps_ratio?: number;
};

export type Capsule = {
  capsule_label: number;
  img_name: string;
  area?: number;
  biovolume?: number;
  cell_count?: number;
  circularity?: number;
  equivalent_diameter_2d?: number;
  equivalent_diameter_3d?: number;
  major_axis?: number;
  minor_axis?: number;
  roundness?: number;
  volume?: number;
};

export type CellularObject = {
  capsule_label: number;
  type: CellularObjectType;
  img_name: string;
  area: number;
  cell_count: number;
  circularity: number;
  equivalent_diameter_2d: number;
  equivalent_diameter_3d: number;
  major_axis: number;
  minor_axis: number;
  roundness: number;
  volume: number;
};
