
import { describe, it, expect } from "vitest";

import {
  calculateMonthlyCost,
  optimizeWorkload,
} from "../src/lib/cost-engine";

import type {
  Workload,
  AIModel,
} from "../src/types/workload";

const workload: Workload = {
  id: "test-1",
  name: "Customer Support Test",
  provider: "Test Provider",
  modelId: "current-model",
  requestsPerMonth: 100000,
  inputTokens: 1000,
  outputTokens: 500,
  taskType: "chat",
  quality: "cheapest",
  repeatedPrefixPercent: 40,
  batchablePercent: 60,
};

const currentModel: AIModel = {
  id: "current-model",
  provider: "Test Provider",
  name: "Current Model",
  inputPrice: 4,
  outputPrice: 20,
  tier: "frontier",
  pricingUrl: "https://example.com",
  checkedDate: "2026-12-26",
};

const alternativeModel: AIModel = {
  id: "alternative-model",
  provider: "Test Provider",
  name: "Alternative Model",
  inputPrice: 0.1,
  outputPrice: 0.5,
  tier: "small",
  cacheReadPrice: 0.01,
  batchDiscount: 0.5,
  pricingUrl: "https://example.com",
  checkedDate: "2026-12-26",
};

describe("TokenWise AI Cost Engine", () => {
  it("calculates the current monthly cost", () => {
    const cost = calculateMonthlyCost(
      workload,
      currentModel
    );

    expect(cost).toBeCloseTo(1400, 2);
  });

  it("calculates the alternative model base cost", () => {
    const cost = calculateMonthlyCost(
      workload,
      alternativeModel
    );

    expect(cost).toBeCloseTo(35, 2);
  });

  it("calculates optimized monthly cost", () => {
    const result = optimizeWorkload(
      workload,
      currentModel,
      alternativeModel
    );

    expect(result.optimizedMonthlyCost)
      .toBeCloseTo(24.5, 2);
  });

  it("calculates monthly savings", () => {
    const result = optimizeWorkload(
      workload,
      currentModel,
      alternativeModel
    );

    expect(result.monthlySavings)
      .toBeCloseTo(1375.5, 2);
  });

  it("calculates annual savings", () => {
    const result = optimizeWorkload(
      workload,
      currentModel,
      alternativeModel
    );

    expect(result.annualSavings)
      .toBeCloseTo(16506, 2);
  });

  it("calculates savings percentage", () => {
    const result = optimizeWorkload(
      workload,
      currentModel,
      alternativeModel
    );

    expect(result.savingsPercent)
      .toBeCloseTo(98.25, 2);
  });

  it("selects the better optimization strategy", () => {
    const result = optimizeWorkload(
      workload,
      currentModel,
      alternativeModel
    );

    expect(result.strategy).toBe("Batch processing");
  });

  it("handles zero monthly requests", () => {
    const cost = calculateMonthlyCost(
      {
        ...workload,
        requestsPerMonth: 0,
      },
      currentModel
    );

    expect(cost).toBe(0);
  });

  it("rejects negative request counts", () => {
    expect(() =>
      calculateMonthlyCost(
        {
          ...workload,
          requestsPerMonth: -100,
        },
        currentModel
      )
    ).toThrow();
  });
});
