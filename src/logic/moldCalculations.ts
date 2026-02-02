export type AreaSize = 'small' | 'medium' | 'large' | 'severe';
export type MoldLocation = 'bathroom' | 'kitchen' | 'basement' | 'attic' | 'hvac' | 'whole-home';
export type MoldSeverity = 'surface' | 'behind-walls' | 'structural';
export type PropertyType = 'apartment' | 'single-family' | 'multi-unit';
export type InsuranceLikelihood = 'likely' | 'possibly' | 'unknown';
export type ResponseType = 'standard' | 'emergency';

export interface MoldInput {
  areaSize: AreaSize;
  moldLocation: MoldLocation;
  moldSeverity: MoldSeverity;
  propertyType: PropertyType;
  testingRequired: boolean;
  insuranceInvolvement: InsuranceLikelihood;
  responseType: ResponseType;
}

export interface MoldResult {
  totalLow: number;
  totalHigh: number;
  testingCostLow: number;
  testingCostHigh: number;
  remediationLow: number;
  remediationHigh: number;
  rebuildEstimateLow: number;
  rebuildEstimateHigh: number;
  timelineDays: string;
  insuranceNote: string;
}

const BASE_COSTS: Record<AreaSize, { low: number; high: number }> = {
  'small': { low: 500, high: 1500 },
  'medium': { low: 1500, high: 6000 },
  'large': { low: 6000, high: 15000 },
  'severe': { low: 15000, high: 35000 }
};

const LOCATION_MODIFIERS: Record<MoldLocation, number> = {
  'bathroom': 1.0,
  'kitchen': 1.0,
  'basement': 1.15,
  'attic': 1.25,
  'hvac': 1.5,
  'whole-home': 1.6
};

const SEVERITY_MODIFIERS: Record<MoldSeverity, number> = {
  'surface': 1.0,
  'behind-walls': 1.3,
  'structural': 1.6
};

const PROPERTY_MODIFIERS: Record<PropertyType, number> = {
  'apartment': 0.9,
  'single-family': 1.0,
  'multi-unit': 1.3
};

const RESPONSE_MODIFIERS: Record<ResponseType, number> = {
  'standard': 1.0,
  'emergency': 1.25
};

const TIMELINES: Record<AreaSize, string> = {
  'small': '1–2 days',
  'medium': '2–5 days',
  'large': '5–10 days',
  'severe': '10–30 days'
};

const INSURANCE_NOTES: Record<InsuranceLikelihood, string> = {
  'likely': 'Insurance may cover significant portion if caused by covered peril (sudden water damage)',
  'possibly': 'Coverage depends on policy and cause; document thoroughly and file claim promptly',
  'unknown': 'Many policies exclude mold; review policy or consult adjuster for coverage details'
};

export function calculateMoldCost(input: MoldInput): MoldResult {
  const base = BASE_COSTS[input.areaSize];
  const locationMod = LOCATION_MODIFIERS[input.moldLocation];
  const severityMod = SEVERITY_MODIFIERS[input.moldSeverity];
  const propertyMod = PROPERTY_MODIFIERS[input.propertyType];
  const responseMod = RESPONSE_MODIFIERS[input.responseType];

  // Calculate remediation cost
  let remediationLow = Math.round(base.low * locationMod * severityMod * propertyMod * responseMod);
  let remediationHigh = Math.round(base.high * locationMod * severityMod * propertyMod * responseMod);

  // Testing costs: $300–$1,000 if required
  let testingCostLow = 0;
  let testingCostHigh = 0;
  if (input.testingRequired) {
    testingCostLow = 300;
    testingCostHigh = 1000;
  }

  // Rebuild estimate (for behind-walls and structural cases)
  let rebuildEstimateLow = 0;
  let rebuildEstimateHigh = 0;
  if (input.moldSeverity === 'behind-walls') {
    rebuildEstimateLow = Math.round(remediationLow * 0.3);
    rebuildEstimateHigh = Math.round(remediationHigh * 0.5);
  } else if (input.moldSeverity === 'structural') {
    rebuildEstimateLow = Math.round(remediationLow * 0.5);
    rebuildEstimateHigh = Math.round(remediationHigh * 0.8);
  }

  // Total costs
  const totalLow = remediationLow + testingCostLow + rebuildEstimateLow;
  const totalHigh = remediationHigh + testingCostHigh + rebuildEstimateHigh;

  return {
    totalLow,
    totalHigh,
    testingCostLow,
    testingCostHigh,
    remediationLow,
    remediationHigh,
    rebuildEstimateLow,
    rebuildEstimateHigh,
    timelineDays: TIMELINES[input.areaSize],
    insuranceNote: INSURANCE_NOTES[input.insuranceInvolvement]
  };
}
