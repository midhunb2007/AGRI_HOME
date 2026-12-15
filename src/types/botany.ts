export type PlantCategory = 'medicinal' | 'fruits' | 'flowers' | 'vegetables';

export interface CategoryMeta {
  id: PlantCategory;
  label: string;
  shortLabel: string;
  headline: string;
  description: string;
  image: string;
  specimenCountLabel: string;
}

export interface NutrientMetric {
  name: string;
  amount: string;
  dailyValue?: string;
}

export interface SeedNutritionProfile {
  seedCommonName: string;
  preparationNote: string;
  caloriesKcal: number;
  proteinG: number;
  carbsG: number;
  fatG: number;
  fiberG: number;
  keyNutrients: NutrientMetric[];
}

export interface PlantNutritionProfile {
  portionLabel: string;
  caloriesKcal: number;
  waterG: number;
  proteinG: number;
  carbsG: number;
  fiberG: number;
  fatG: number;
  keyNutrients: NutrientMetric[];
  culinaryAndHealthNote: string;
}

export interface PlantFertilizerRecommendation {
  fertilizerId: string;
  stage: string;
  dosage: string;
  reason: string;
}

export interface PlantEntry {
  id: string;
  name: string;
  scientificName: string;
  family: string;
  category: PlantCategory;
  image?: string;
  summary: string;
  botanicalAccent: string;
  soil: {
    type: string;
    phRange: string;
    drainage: string;
    organicMatter: string;
  };
  climate: {
    temperatureRange: string;
    sunlight: string;
    humidity: string;
    frostSensitivity: string;
    waterNeeds: string;
  };
  plantingSeasons: {
    primarySeason: string;
    sowingWindow: string;
    germinationDays: string;
    daysToHarvest: string;
    spacing: string;
  };
  nutrition: PlantNutritionProfile;
  seedEdible: boolean;
  seedStatusNote: string;
  seedNutrition?: SeedNutritionProfile;
  medicinalUses?: {
    primaryPartUsed: string;
    activeCompounds: string;
    therapeuticUses: string[];
    traditionalPreparation: string;
    safetyNote: string;
  };
  recommendedFertilizers: PlantFertilizerRecommendation[];
}

export type FertilizerType = 'organic' | 'inorganic';

export interface FertilizerEntry {
  id: string;
  name: string;
  type: FertilizerType;
  npkRatio: string;
  sourceOrComposition: string;
  releaseSpeed: string;
  applicationTiming: string;
  dosageGuide: string;
  soilImpact: string;
  description: string;
  benefits: string[];
  cautions: string;
  recommendedPlants: {
    plantId: string;
    applicationNote: string;
  }[];
}

export type PestThreatCategory = 'disease' | 'beetle-insect' | 'fruit-attack';

export type PestSeverity = 'Moderate' | 'High' | 'Critical';

export type PestVisualPlateVariant =
  | 'blight-spots'
  | 'root-rot'
  | 'aphid-curl'
  | 'blossom-end-rot';

export interface PestPreventionStep {
  method: string;
  timing: string;
  detail: string;
}

export interface PestDiseaseEntry {
  id: string;
  name: string;
  scientificOrPathogen: string;
  category: PestThreatCategory;
  targetPart: string;
  severity: PestSeverity;
  image?: string;
  visualPlateVariant?: PestVisualPlateVariant;
  imageCaption: string;
  overview: string;
  plantSigns: string[];
  fruitImpactNote?: string;
  preventionSteps: PestPreventionStep[];
  organicRemedy: string;
  affectedPlantIds: string[];
}

