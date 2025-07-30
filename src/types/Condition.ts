import type { ApiCondition, ApiConditionSpecs } from "./api/Condition";
import type { ConditionType, MediumType, VesselType } from "./Enum";

/**
 * The Condition object (frontend model)
 */
export class Condition {
  readonly id: number;
  createdAt: Date;
  encapsulationId: number;
  name: string;
  dateD0: Date;
  medium: MediumType;
  type: ConditionType;
  vessel: VesselType;

  constructor(apiObject: ApiCondition) {
    this.id = apiObject.condition_id;
    this.createdAt = new Date(apiObject.created_at);
    this.encapsulationId = apiObject.encapsulation_id;
    this.name = apiObject.name;
    this.dateD0 = new Date(apiObject.date_d0);
    this.medium = apiObject.medium;
    this.type = apiObject.type;
    this.vessel = apiObject.vessel;
  }

  /**
   * Convert the Condition object back to an API object
   */
  toApiObject(): ApiCondition {
    return {
      condition_id: this.id,
      created_at: this.createdAt.toISOString(),
      encapsulation_id: this.encapsulationId,
      name: this.name,
      date_d0: this.dateD0.toISOString(),
      medium: this.medium,
      type: this.type,
      vessel: this.vessel,
    };
  }
}

/**
 * The ConditionSpecs object (frontend model)
 */
export class ConditionSpecs {
  dateD0: Date;
  medium: string;
  type: string;
  vessel: string;
  encapsulation: {
    chipSn: string;
    loadingDensity: number;
    matrix: string;
    voltage: number;
    experiment: {
      encapsulator: string;
    };
  };

  constructor(apiObject: ApiConditionSpecs) {
    this.dateD0 = new Date(apiObject.date_d0);
    this.medium = apiObject.medium;
    this.type = apiObject.type;
    this.vessel = apiObject.vessel;
    this.encapsulation = {
      chipSn: apiObject.encapsulation.chip_sn,
      loadingDensity: apiObject.encapsulation.loading_density,
      matrix: apiObject.encapsulation.matrix,
      voltage: apiObject.encapsulation.voltage,
      experiment: {
        encapsulator: apiObject.encapsulation.experiment.encapsulator,
      },
    };
  }
}
