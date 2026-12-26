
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
