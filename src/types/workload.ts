
export type TaskType =
  | "chat"
  | "classification"
  | "summarization"
  | "code"
  | "rag"
  | "agentic";

export type QualityRequirement =
  | "frontier"
  | "balanced"
  | "cheapest";

export type ModelTier =
  | "frontier"
  | "mid"
  | "small";

export interface Workload {
  id: string;
  name: string;
  provider: string;
  modelId: string;
  requestsPerMonth: number;
  inputTokens: number;
  outputTokens: number;
  taskType: TaskType;
  quality: QualityRequirement;
  repeatedPrefixPercent: number;
  batchablePercent: number;
}

export interface AIModel {
  id: string;
  provider: string;
  name: string;
  inputPrice: number;
  outputPrice: number;
  tier: ModelTier;
  cacheReadPrice?: number;
  cacheWritePrice?: number;
  batchDiscount?: number;
  pricingUrl: string;
  checkedDate: string;
}

export interface CostResult {
  workloadId: string;
  currentModel: string;
  recommendedModel: string;
  currentMonthlyCost: number;
  optimizedMonthlyCost: number;
  monthlySavings: number;
  annualSavings: number;
  savingsPercent: number;
  downgradeSavings: number;
  cachingSavings: number;
  batchSavings: number;
  routingSavings: number;
  committedSavings: number;
}
