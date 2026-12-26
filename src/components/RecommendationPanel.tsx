
"use client";

import { useState } from "react";

import {
  recommendModels,
  calculateSmartRouting,
  calculateCommittedCapacity,
} from "../lib/recommendation-engine";

import type {
  AIModel,
  Workload,
} from "../types/workload";

interface Props {
  workload: Workload;
  currentModel: AIModel;
}

export default function RecommendationPanel({
  workload,
  currentModel,
}: Props) {
  const [simplePercent, setSimplePercent] = useState(70);

  const recommendations = recommendModels(
    workload,
    currentModel
  );

  const best = recommendations[0];

  const money = (value: number) =>
    value.toLocaleString("en-US", {
      style: "currency",
      currency: "USD",
    });

  if (!best) {
    return (
      <p className="mt-6 text-slate-400">
        No models match your quality requirements.
      </p>
    );
  }

  const routing = calculateSmartRouting(
    workload,
    currentModel,
    best.model,
    simplePercent
  );

  const committed = calculateCommittedCapacity(
    best.optimizedMonthlyCost,
    20
  );

  return (
    <section className="mt-10 space-y-6">

      <h3 className="text-3xl font-bold">
        Intelligent Recommendations
      </h3>

      <p className="text-sm text-slate-400">
        Explore cost-ranked models based on your
        workload and quality preferences.
      </p>

      {/* Recommended Models */}

      <div className="grid gap-4">

        {recommendations.map((item, index) => (
          <div
            key={item.model.id}
            className="rounded-2xl border border-slate-700 bg-slate-950 p-6"
          >

            <p className="text-sm font-semibold text-emerald-400">
              {index === 0
                ? "Lowest Estimated Cost"
                : `Alternative ${index + 1}`}
            </p>

            <h4 className="mt-2 text-xl font-bold">
              {item.model.name}
            </h4>

            <p className="text-sm text-slate-400">
              {item.model.provider} | {item.model.tier} tier
            </p>

            <div className="mt-4 grid grid-cols-2 gap-4">

              <div>
                <p className="text-sm text-slate-400">
                  Estimated Monthly Cost
                </p>

                <p className="text-2xl font-bold text-emerald-400">
                  {money(item.optimizedMonthlyCost)}
                </p>
              </div>

              <div>
                <p className="text-sm text-slate-400">
                  Monthly Savings
                </p>

                <p
                  className={`text-2xl font-bold ${
                    item.monthlySavings < 0
                      ? "text-red-400"
                      : "text-emerald-400"
                  }`}
                >
                  {money(item.monthlySavings)}
                </p>
              </div>

            </div>

            <p className="mt-4 text-sm text-slate-300">
              {item.reason}
            </p>

            <p className="mt-2 text-sm text-slate-400">
              Strategy: {item.strategy}
            </p>

            <a
              href={item.model.pricingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-block text-sm text-emerald-400"
            >
              View provider pricing
            </a>

          </div>
        ))}

      </div>

      {/* Smart Routing */}

      <div className="rounded-2xl border border-slate-700 bg-slate-950 p-6">

        <h4 className="text-xl font-bold text-emerald-400">
          Smart Routing Simulator
        </h4>

        <p className="mt-2 text-sm text-slate-400">
          Estimate savings by sending simpler requests
          to a lower-cost model.
        </p>

        <div className="mt-6 flex justify-between">

          <label htmlFor="simple-requests">
            Simple Requests
          </label>

          <span className="font-bold text-emerald-400">
            {simplePercent}%
          </span>

        </div>

        <input
          id="simple-requests"
          type="range"
          min="0"
          max="100"
          step="5"
          value={simplePercent}
          onChange={(event) =>
            setSimplePercent(Number(event.target.value))
          }
          className="mt-4 w-full accent-emerald-400"
        />

        <div className="mt-6 grid gap-4 md:grid-cols-2">

          <div className="rounded-xl bg-slate-900 p-4">

            <p className="text-sm text-slate-400">
              Complex Requests
            </p>

            <p className="mt-2 text-2xl font-bold text-blue-400">
              {100 - simplePercent}%
            </p>

            <p className="mt-2 text-sm">
              {currentModel.name}
            </p>

          </div>

          <div className="rounded-xl bg-slate-900 p-4">

            <p className="text-sm text-slate-400">
              Simple Requests
            </p>

            <p className="mt-2 text-2xl font-bold text-emerald-400">
              {simplePercent}%
            </p>

            <p className="mt-2 text-sm">
              {best.model.name}
            </p>

          </div>

        </div>

        <div className="mt-6 space-y-4">

          <div className="flex justify-between">
            <span>Original Monthly Cost</span>
            <strong>{money(routing.originalCost)}</strong>
          </div>

          <div className="flex justify-between">
            <span>Routed Monthly Cost</span>
            <strong>{money(routing.routedCost)}</strong>
          </div>

          <div className="flex justify-between">
            <span>Monthly Savings</span>

            <strong
              className={
                routing.monthlySavings < 0
                  ? "text-red-400"
                  : "text-emerald-400"
              }
            >
              {money(routing.monthlySavings)}
            </strong>
          </div>

          <div className="flex justify-between">
            <span>Annual Savings</span>

            <strong
              className={
                routing.annualSavings < 0
                  ? "text-red-400"
                  : "text-emerald-400"
              }
            >
              {money(routing.annualSavings)}
            </strong>
          </div>

        </div>

        <p className="mt-4 text-xs text-slate-400">
          This is a cost simulation, not live API routing.
          It assumes equal average token usage and excludes
          routing overhead, caching and batch discounts.
        </p>

      </div>

      {/* Committed Capacity */}

      <div className="rounded-2xl border border-slate-700 bg-slate-950 p-6">

        <h4 className="text-xl font-bold text-emerald-400">
          Committed Capacity Estimate
        </h4>

        <p className="mt-2 text-sm text-slate-400">
          Illustrative scenario with an assumed
          20% additional discount.
        </p>

        <div className="mt-6 space-y-4">

          <div className="flex justify-between">
            <span>Before Discount</span>

            <strong>
              {money(committed.originalMonthlyCost)}
            </strong>
          </div>

          <div className="flex justify-between">
            <span>After Discount</span>

            <strong className="text-emerald-400">
              {money(committed.committedMonthlyCost)}
            </strong>
          </div>

          <div className="flex justify-between">
            <span>Additional Monthly Savings</span>

            <strong className="text-emerald-400">
              {money(committed.monthlySavings)}
            </strong>
          </div>

          <div className="flex justify-between">
            <span>Additional Annual Savings</span>

            <strong className="text-emerald-400">
              {money(committed.annualSavings)}
            </strong>
          </div>

        </div>

        <p className="mt-5 text-xs text-slate-400">
          The discount is hypothetical and assumes it can
          be combined with the selected optimization.
          Actual commercial terms, minimum commitments
          and discount eligibility must be verified.
        </p>

      </div>

      <p className="text-xs text-slate-400">
        Recommendations use rule-based model tiers.
        Evaluate accuracy, latency, context limits and
        provider pricing before changing production models.
        These scenarios should not be added together.
      </p>

    </section>
  );
}
