import type { AlgorithmName, MicroscopeSnName, SoftwareVersion } from "../Enum";

/** The request/response object used when retrieving an analysis */
export interface ApiAnalysis {
  analysis_id: number;
  created_at: string;
  condition_id: number;
  name: string;
  aggregate_ratio: number;
  algorithm: AlgorithmName;
  caps_nbr: number;
  cyst_ratio: number;
  date: string;
  empty_caps_ratio: number;
  microscope_sn: MicroscopeSnName;
  software_version: SoftwareVersion;
}

/** The request/response object used when retrieving statistics from an analysis */
export interface ApiStatisticRow {
  name: string;
  stats: {
    name: StatisticType;
    mean: number | null;
    median: number | null;
    stdDev: number | null;
  }[];
}

/** The response object used when displaying compared analysis with context */
export interface ApiAnalysisContext {
  analysis_id: number;
  name: string;
  date: string;
  condition: {
    condition_id: number;
    name: string;
    encapsulation: {
      encapsualtion_id: number;
      name: string;
      experiment: {
        experiment_id: number;
        name: string;
        project: {
          project_id: number;
          name: string;
        };
      };
    };
  };
}

export interface ApiHistogramBin {
  value: number;
  frequency: number;
  number: number;
}

export interface ApiAnalysisHistogram {
  analysis_id: number;
  histogram: ApiHistogramBin[];
}

export interface ApiXYChartBin {
  xValue: number;
  frequency: number;
  number: number;
}

export interface ApiAnalysisXYChart {
  analysis_id: number;
  histogram: ApiXYBin[];
}

/** Each XY bin from the backend for a chart */
export interface ApiXYChartBin {
  x: number;
  y: number;
}

/** The per-analysis response for the scatter chart */
export interface ApiAnalysisXYChart {
  analysis_id: number;
  data: [number, number][];
}
