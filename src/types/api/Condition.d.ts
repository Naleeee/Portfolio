import type { ConditionType, MediumType, VesselType } from "../Enum";

/** The request/response object used when retrieving a condition */
export interface ApiCondition {
  condition_id: number;
  created_at: string;
  encapsulation_id: number;
  name: string;
  date_d0: string;
  medium: MediumType;
  type: ConditionType;
  vessel: VesselType;
}

/** The request/response object used when retrieving the specs of a condition */
export interface ApiConditionSpecs {
  date_d0: string;
  medium: string;
  type: string;
  vessel: string;
  encapsulation: {
    chip_sn: string;
    loading_density: number;
    matrix: string;
    voltage: number;
    experiment: {
      encapsulator: string;
    };
  };
}
