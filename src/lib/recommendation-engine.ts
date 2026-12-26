
import { AI_MODELS } from "./models";

import {
  calculateMonthlyCost,
  optimizeWorkload,
} from "./cost-engine";

import type {
  AIModel,
  Workload,
} from "../types/workload";

export function isModelSuitable(
  workload: Workload,
  model: AIModel
): boolean {
  // Strict quality requirement.
  if (workload.quality === "frontier") {
    return model.tier === "frontier";
  }

  // Balanced quality requirement.
  if (workload.quality === "balanced") {
    switch (workload.taskType) {
      case "agentic":
        return model.tier === "frontier";

      case "code":
      case "rag":
      case "chat":
        return model.tier !== "small";

      case "classification":
      case "summarization":
        return true;
    }
  }

  // Cost-first requirement.
  return true;
}

export function recommendModels(
  workload: Workload,
  currentModel: AIModel
) {
  const recommendations = AI_MODELS
    .filter((model) =>
      isModelSuitable(workload, model)
    )
    .map((model) => {
      const report = optimizeWorkload(
        workload,
        currentModel,
        model
      );

      return {
        model,
        ...report,
        reason: getRecommendationReason(
          workload,
          model
        ),
      };
    })
    .sort(
      (a, b) =>
        a.optimizedMonthlyCost -
        b.optimizedMonthlyCost
    );

  return recommendations.slice(0, 3);
}

export function getRecommendationReason(
  workload: Workload,
  model: AIModel
): string {
  if (workload.quality === "frontier") {
    return (
      `${model.name} meets the configured ` +
      "frontier-tier requirement."
    );
  }

  if (workload.quality === "cheapest") {
    return (
      `${model.name} is a cost-first candidate. ` +
      "Validate task accuracy before switching."
    );
  }

  if (
    workload.taskType === "classification" ||
    workload.taskType === "summarization"
  ) {
    return (
      `${model.name} is a candidate for ` +
      "routine text processing tasks."
    );
  }

  return (
    `${model.name} matches the configured ` +
    "quality-tier rules."
  );
}

export function calculateSmartRouting(
  workload: Workload,
  primaryModel: AIModel,
  secondaryModel: AIModel,
  simpleRequestPercent: number
) {
  if (
    !Number.isFinite(simpleRequestPercent) ||
    simpleRequestPercent < 0 ||
    simpleRequestPercent > 100
  ) {
    throw new Error("Invalid routing percentage");
  }

  const simpleRatio =
    simpleRequestPercent / 100;

  const complexRatio = 1 - simpleRatio;

  const originalCost = calculateMonthlyCost(
    workload,
    primaryModel
  );

  const primaryCost = calculateMonthlyCost(
    {
      ...workload,
      requestsPerMonth:
        workload.requestsPerMonth *
        complexRatio,
    },
    primaryModel
  );

  const secondaryCost = calculateMonthlyCost(
    {
      ...workload,
      requestsPerMonth:
        workload.requestsPerMonth *
        simpleRatio,
    },
    secondaryModel
  );

  const routedCost =
    primaryCost + secondaryCost;

  const monthlySavings =
    originalCost - routedCost;

  return {
    primaryModel: primaryModel.name,
    secondaryModel: secondaryModel.name,
    simpleRequestPercent,
    complexRequestPercent:
      100 - simpleRequestPercent,
    originalCost,
    routedCost,
    monthlySavings,
    annualSavings: monthlySavings * 12,
    savingsPercent:
      originalCost > 0
        ? (monthlySavings / originalCost) * 100
        : 0,
  };
}

export function calculateCommittedCapacity(
  monthlyCost: number,
  discountPercent = 20
) {
  if (
    !Number.isFinite(monthlyCost) ||
    monthlyCost < 0 ||
    !Number.isFinite(discountPercent) ||
    discountPercent < 0 ||
    discountPercent > 100
  ) {
    throw new Error(
      "Invalid committed capacity values"
    );
  }

  const monthlySavings =
    monthlyCost * (discountPercent / 100);

  return {
    originalMonthlyCost: monthlyCost,
    committedMonthlyCost:
      monthlyCost - monthlySavings,
    discountPercent,
    monthlySavings,
    annualSavings: monthlySavings * 12,
  };
}
