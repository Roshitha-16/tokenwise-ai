
import type { AIModel, Workload } from "../types/workload";

export function calculateMonthlyCost(
  workload: Workload,
  model: AIModel
): number {
  const values = [
    workload.requestsPerMonth,
    workload.inputTokens,
    workload.outputTokens,
    model.inputPrice,
    model.outputPrice,
  ];

  if (values.some((value) => !Number.isFinite(value) || value < 0)) {
    throw new Error("Invalid workload or model pricing");
  }

  const inputCost =
    (workload.requestsPerMonth *
      workload.inputTokens *
      model.inputPrice) /
    1_000_000;

  const outputCost =
    (workload.requestsPerMonth *
      workload.outputTokens *
      model.outputPrice) /
    1_000_000;

  return inputCost + outputCost;
}

export function calculateSavings(
  currentCost: number,
  optimizedCost: number
) {
  const monthlySavings = currentCost - optimizedCost;

  return {
    currentMonthlyCost: currentCost,
    optimizedMonthlyCost: optimizedCost,
    monthlySavings,
    annualSavings: monthlySavings * 12,
    savingsPercent:
      currentCost > 0
        ? (monthlySavings / currentCost) * 100
        : 0,
  };
}

function percentage(value: number): number {
  if (!Number.isFinite(value)) {
    throw new Error("Invalid percentage");
  }

  return Math.min(100, Math.max(0, value)) / 100;
}

export function calculateCachingSavings(
  workload: Workload,
  model: AIModel
): number {
  calculateMonthlyCost(workload, model);

  if (model.cacheReadPrice === undefined) {
    return 0;
  }

  const cachedTokens =
    workload.requestsPerMonth *
    workload.inputTokens *
    percentage(workload.repeatedPrefixPercent);

  const priceDifference = Math.max(
    0,
    model.inputPrice - model.cacheReadPrice
  );

  return (cachedTokens * priceDifference) / 1_000_000;
}

export function calculateBatchSavings(
  workload: Workload,
  model: AIModel
): number {
  const baseCost = calculateMonthlyCost(workload, model);

  if (model.batchDiscount === undefined) {
    return 0;
  }

  const discount = Math.min(
    1,
    Math.max(0, model.batchDiscount)
  );

  return (
    baseCost *
    percentage(workload.batchablePercent) *
    discount
  );
}

export function optimizeWorkload(
  workload: Workload,
  currentModel: AIModel,
  alternativeModel: AIModel
) {
  const currentCost = calculateMonthlyCost(
    workload,
    currentModel
  );

  const alternativeCost = calculateMonthlyCost(
    workload,
    alternativeModel
  );

  const cachingSavings = calculateCachingSavings(
    workload,
    alternativeModel
  );

  const batchSavings = calculateBatchSavings(
    workload,
    alternativeModel
  );

  // Use the larger strategy independently.
  // Avoid double-counting discounts.
  const strategySavings = Math.max(
    cachingSavings,
    batchSavings
  );

  const optimizedCost = Math.max(
    0,
    alternativeCost - strategySavings
  );

  return {
    ...calculateSavings(currentCost, optimizedCost),

    currentModel: currentModel.name,
    recommendedModel: alternativeModel.name,

    alternativeBaseCost: alternativeCost,

    downgradeSavings: currentCost - alternativeCost,

    cachingSavings:
      cachingSavings >= batchSavings
        ? cachingSavings
        : 0,

    batchSavings:
      batchSavings > cachingSavings
        ? batchSavings
        : 0,

    routingSavings: 0,
    committedSavings: 0,

    strategy:
      strategySavings === 0
        ? "Model comparison only"
        : cachingSavings >= batchSavings
        ? "Prompt caching"
        : "Batch processing",
  };
}

