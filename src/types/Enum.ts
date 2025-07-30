export const ALGORITHM_NAME_VALUES = [
  "RD_EMPTY_CAPS_GENERIC",
  "RD_EMPTY_CAPS_SMALL_CAPS",
  "RD_D0",
  "RD_D1_PLUS",
  "RD_D6_PLUS",
  "RD_DISSOCIATION",
  "RD_CONFLUENCY",
  "PARKINSON_D0",
  "PARKINSON_CAPSULE_CLASSIFICATION_D10",
  "PARKINSON_CAPSULE_CLASSIFICATION_D24",
  "PARKINSON_DS_DP_MICROTISSUES_DISTRIBUTION",
  "PARKINSON_DS_DP_OVERSIZE_MICROTISSUES",
  "ESC_BIG_EMPTY_CAPS",
  "ESC_3D_MONITORING",
  "ESC_D0",
] as const;
/** The analysis algorithm applied to the sample */
export type AlgorithmName = (typeof ALGORITHM_NAME_VALUES)[number];

export const CELLULAR_OBJECT_VALUES = ["AGGREGATE", "GROUP_OF_CELLS", "CYST"] as const;
/** The type of cellular object analyzed within a capsule */
export type CellularObjectType = (typeof CELLULAR_OBJECT_VALUES)[number];

export const CHIP_TYPE_VALUES = ["SK", "HF", "CN"] as const;
/** The type of chip used for encapsulation */
export type ChipType = (typeof CHIP_TYPE_VALUES)[number];

export const CHIP_DIAMETER_TYPES_VALUES = ["100", "215"] as const;
/** The type of chip diameter used for encapsulation */
export type ChipDiameterType = (typeof CHIP_DIAMETER_TYPES_VALUES)[number];

export const CONDITION_TYPE_VALUES = ["CULTURE_3D", "ENCAPSULATION"] as const;
/** The type of experimental condition (e.g., encapsulation or 3D culture) */
export type ConditionType = (typeof CONDITION_TYPE_VALUES)[number];

export const ENCAPSULATOR_NAME_VALUES = [
  "CETONI",
  "CETONI_V2",
  "SAKURA",
  "PRECISION",
  "TB_600ML_H_NASA",
  "TB_HFR_NASA",
  "TB_MGA",
  "TB_PARRALELIZATION",
  "TB_HFR_HV",
  "TB_ELECTRO_DRIPPING",
] as const;
/** The encapsulator device used in an experiment */
export type EncapsulatorName = (typeof ENCAPSULATOR_NAME_VALUES)[number];

export const MEDIUM_VALUES = [
  "NUTRISTEM",
  "MTESR",
  "MTESR_PLUS",
  "RPMI1640",
  "HBM",
  "STEMFIT_BASIC_03",
  "EMEM_10_PERCENT_FBS",
  "NEUROBASAL_PLUS_BDNF",
  "DMEM_F12",
  "STEMMACS_IPS_BREW_XF",
  "CA_100MH",
  "OTHER",
] as const;
/** The culture medium used in a condition */
export type MediumType = (typeof MEDIUM_VALUES)[number];

export const MICROSCOPE_SN_NAME_VALUES = ["3309", "3812", "3623", "3569"] as const;
/** The microscope serial/name used for analysis */
export type MicroscopeSnName = (typeof MICROSCOPE_SN_NAME_VALUES)[number];

export const SOFTWARE_VERSION_VALUES = ["V349", "V656", "V682"] as const;
/** The software version used for analysis */
export type SoftwareVersion = (typeof SOFTWARE_VERSION_VALUES)[number];

export const STATISTIC_TYPE_VALUES = [
  "AREA",
  "CELLS_PER_CAPS",
  "EQU_2D_DIA",
  "EQU_3D_DIA",
  "MAJOR_AXIS",
  "MINOR_AXIS",
  "VOLUME",
] as const;
/** The type of statistics linked to an analysis */
export type StatisticType = (typeof STATISTIC_TYPE_VALUES)[number];

export const VESSEL_TYPE_VALUES = [
  "96_WP",
  "48_WP",
  "24_WP",
  "12_WP",
  "6_WP",
  "T175",
  "T75",
  "T25",
  "T12.5",
  "MINIBIO",
] as const;
/** The type of vessel used for culturing */
export type VesselType = (typeof VESSEL_TYPE_VALUES)[number];
