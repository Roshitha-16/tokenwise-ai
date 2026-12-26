
"use client";

import { useState } from "react";
import {
  calculateMonthlyCost,
  calculateSavings,
} from "../lib/cost-engine";
import type { AIModel, Workload } from "../types/workload";

export default function WorkloadCalculator() {
  const [requests, setRequests] = useState(100000);
  const [inputTokens, setInputTokens] = useState(1000);
  const [outputTokens, setOutputTokens] = useState(500);
  const [inputPrice, setInputPrice] = useState(2);
  const [outputPrice, setOutputPrice] = useState(8);
  const [newInputPrice, setNewInputPrice] = useState(0.5);
  const [newOutputPrice, setNewOutputPrice] = useState(2);

  const [result, setResult] = useState<
    ReturnType<typeof calculateSavings> | null
  >(null);

  const fields = [
    { label: "Monthly requests", value: requests, set: setRequests },
    { label: "Input tokens per request", value: inputTokens, set: setInputTokens },
    { label: "Output tokens per request", value: outputTokens, set: setOutputTokens },
    { label: "Current input price ($/1M)", value: inputPrice, set: setInputPrice },
    { label: "Current output price ($/1M)", value: outputPrice, set: setOutputPrice },
    { label: "Alternative input price ($/1M)", value: newInputPrice, set: setNewInputPrice },
    { label: "Alternative output price ($/1M)", value: newOutputPrice, set: setNewOutputPrice },
  ];

  function calculate() {
    const workload: Workload = {
      id: "1",
      name: "My workload",
      provider: "Manual",
      modelId: "current",
      requestsPerMonth: requests,
      inputTokens,
      outputTokens,
      taskType: "chat",
      quality: "balanced",
      repeatedPrefixPercent: 0,
      batchablePercent: 0,
    };

    const current: AIModel = {
      id: "current",
      provider: "Manual",
      name: "Current model",
      inputPrice,
      outputPrice,
      tier: "frontier",
      pricingUrl: "",
      checkedDate: "",
    };

    const alternative: AIModel = {
      ...current,
      id: "alternative",
      name: "Alternative model",
      inputPrice: newInputPrice,
      outputPrice: newOutputPrice,
    };

    setResult(
      calculateSavings(
        calculateMonthlyCost(workload, current),
        calculateMonthlyCost(workload, alternative)
      )
    );
  }

  return (
    <div className="mt-8 border-t border-slate-700 pt-8">
      <h3 className="text-2xl font-bold">
        Manual Cost Calculator
      </h3>

      <p className="mt-2 text-sm text-slate-400">
        Enter workload details and compare model prices.
        Default prices are illustrative.
      </p>

      <form
        className="mt-6"
        onSubmit={(event) => {
          event.preventDefault();
          calculate();
        }}
      >
        <div className="grid gap-5 md:grid-cols-2">
          {fields.map((field) => (
            <label key={field.label} className="block">
              <span className="text-sm text-slate-300">
                {field.label}
              </span>

              <input
                type="number"
                min="0"
                step="any"
                required
                value={field.value}
                onChange={(event) => {
                  field.set(Number(event.target.value));
                  setResult(null);
                }}
                className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-950 p-3 text-white focus:border-emerald-400"
              />
            </label>
          ))}
        </div>

        <button
          type="submit"
          className="mt-6 w-full rounded-xl bg-emerald-400 p-4 font-bold text-slate-950 hover:bg-emerald-300"
        >
          Calculate Savings
        </button>
      </form>

      {result && (
        <div aria-live="polite" className="mt-8">
          <h3 className="text-2xl font-bold">
            Your Cost Report
          </h3>

          <div className="mt-5 grid gap-4 md:grid-cols-2">
            {[
              ["Current Monthly Cost", result.currentMonthlyCost],
              ["Alternative Monthly Cost", result.optimizedMonthlyCost],
              ["Monthly Savings", result.monthlySavings],
              ["Annual Savings", result.annualSavings],
            ].map(([label, value]) => (
              <div
                key={label}
                className="rounded-xl border border-slate-700 bg-slate-950 p-5"
              >
                <p className="text-sm text-slate-400">
                  {label}
                </p>
                <p className="mt-2 text-3xl font-bold text-emerald-400">
                  ${Number(value).toFixed(2)}
                </p>
              </div>
            ))}
          </div>

          <p className="mt-5 text-center text-xl font-semibold">
            {result.savingsPercent.toFixed(1)}% savings
          </p>

          <p className="mt-3 text-sm text-slate-400">
            This comparison does not yet assess model quality.
          </p>
        </div>
      )}
    </div>
  );
}
