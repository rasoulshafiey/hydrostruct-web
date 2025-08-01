export interface AnalysisReportData {
  isStructureValid: boolean;
  invalidReason: string | null;
  estimatedName: string;
  structureType: string;
  dimensions: {
    height: string;
    length: string;
    width: string;
    reference: string;
  };
  material: string;
  purpose: string;
  condition: string;
  damageAnalysis: {
    isDamaged: boolean;
    damageVolume: string | null;
    probableCause: string | null;
  };
  reconstructionSuggestion: string;
  costAndTimeEstimate: {
    cost: string;
    time: string;
  };
  preliminaryPlan: string;
  locationAnalysis: string;
  remainingLifespan: string;
}

export interface LearningData {
    image: File;
    name: string;
    type: string;
    material: string;
    length: string;
    width: string;
    height: string;
    condition: string;
    damageCause: string;
    purpose: string;
    reconstructionSuggestion: string;
}