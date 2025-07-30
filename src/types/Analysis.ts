import type {
  ApiAnalysis,
  ApiAnalysisContext,
  ApiAnalysisHistogram,
  ApiAnalysisXYChart,
  ApiHistogramBin,
  ApiStatisticRow,
} from "./api/Analysis";
import type { AlgorithmName, MicroscopeSnName, SoftwareVersion, StatisticType } from "./Enum";

/**
 * The Analysis object (frontend model)
 */
export class Analysis {
  readonly id: number;
  createdAt: Date;
  conditionId: number;
  name: string;
  aggregateRatio: number;
  algorithm: AlgorithmName;
  capsNbr: number;
  cystRatio: number;
  date: string;
  emptyCapsRatio: number;
  microscopeSn: MicroscopeSnName;
  softwareVersion: SoftwareVersion;

  constructor(apiObject: ApiAnalysis) {
    this.id = apiObject.analysis_id;
    this.createdAt = new Date(apiObject.created_at);
    this.conditionId = apiObject.condition_id;
    this.name = apiObject.name;
    this.aggregateRatio = apiObject.aggregate_ratio;
    this.algorithm = apiObject.algorithm;
    this.capsNbr = apiObject.caps_nbr;
    this.cystRatio = apiObject.cyst_ratio;
    this.date = apiObject.date;
    this.emptyCapsRatio = apiObject.empty_caps_ratio;
    this.microscopeSn = apiObject.microscope_sn;
    this.softwareVersion = apiObject.software_version;
  }

  /**
   * Convert the Analysis object back to an API object
   */
  toApiObject(): ApiAnalysis {
    return {
      analysis_id: this.id,
      created_at: this.createdAt.toISOString(),
      name: this.name,
      date: this.date,
      algorithm: this.algorithm,
      aggregate_ratio: this.aggregateRatio,
      caps_nbr: this.capsNbr,
      condition_id: this.conditionId,
      cyst_ratio: this.cystRatio,
      empty_caps_ratio: this.emptyCapsRatio,
      microscope_sn: this.microscopeSn,
      software_version: this.softwareVersion,
    };
  }
}

/**
 * The StatisticRow object (frontend model)
 */
export class StatisticRow {
  name: string;
  stats: {
    name: StatisticType;
    mean: number | null;
    median: number | null;
    stdDev: number | null;
  }[];

  constructor(apiRow: ApiStatisticRow) {
    this.name = apiRow.name;
    this.stats = apiRow.stats.map((stat) => ({
      name: stat.name,
      mean: stat.mean,
      median: stat.median,
      stdDev: stat.stdDev,
    }));
  }

  /**
   * Convert back to ApiStatisticRow
   */
  toApiObject(): ApiStatisticRow {
    return {
      name: this.name,
      stats: this.stats.map((stat) => ({
        name: stat.name,
        mean: stat.mean,
        median: stat.median,
        stdDev: stat.stdDev,
      })),
    };
  }
}

/**
 * The AnalysisContext object (frontend model)
 */
export class AnalysisContext {
  analysisId: number;
  name: string;
  date: Date;
  condition: {
    conditionId: number;
    name: string | null;
    encapsulation: {
      encapsulationId: number;
      name: string | null;
      experiment: {
        experimentId: number;
        name: string | null;
        project: {
          project_id: number;
          name: string | null;
        };
      };
    };
  };

  constructor(api: ApiAnalysisContext) {
    this.analysisId = api.analysis_id;
    this.name = api.name;
    this.date = new Date(api.date);
    this.condition = {
      conditionId: api.condition.condition_id,
      name: api.condition.name,
      encapsulation: {
        encapsulationId: api.condition.encapsulation.encapsualtion_id,
        name: api.condition.encapsulation.name,
        experiment: {
          experimentId: api.condition.encapsulation.experiment.experiment_id,
          name: api.condition.encapsulation.experiment.name,
          project: {
            project_id: api.condition.encapsulation.experiment.project.project_id,
            name: api.condition.encapsulation.experiment.project.name,
          },
        },
      },
    };
  }
}

/**
 * A row of the AnalysisHistogram object (frontend model)
 */
export class HistogramBin {
  value: number;
  frequency: number;
  number: number;

  constructor(api: ApiHistogramBin) {
    this.value = api.value;
    this.frequency = api.frequency;
    this.number = api.number;
  }
}

/**
 * The AnalysisHistogram object used for graphs (frontend model)
 */
export class AnalysisHistogram {
  analysisId: number;
  histogram: HistogramBin[];

  constructor(api: ApiAnalysisHistogram) {
    this.analysisId = api.analysis_id;
    this.histogram = api.histogram.map((bin) => new HistogramBin(bin));
  }
}

/**
 * A single XY point in the scatter (frontend model)
 */
export class XYChartPoint {
  x: number;
  y: number;

  constructor(api: [number, number]) {
    this.x = api[0];
    this.y = api[1];
  }
}

/**
 * The per-analysis scatter chart object (frontend model)
 */
export class AnalysisXYChart {
  analysisId: number;
  data: XYChartPoint[];

  constructor(api: ApiAnalysisXYChart) {
    this.analysisId = api.analysis_id;
    this.data = api.data.map((pair) => new XYChartPoint(pair));
  }
}
