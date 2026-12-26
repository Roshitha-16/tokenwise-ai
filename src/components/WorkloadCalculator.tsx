
"use client";

import { useState } from "react";
import { AI_MODELS } from "../lib/models";
import {
  calculateMonthlyCost,
  calculateSavings,
} from "../lib/cost-engine";
import type { Workload } from "../types/workload";

export default function WorkloadCalculator() {
  const [requests, setRequests] = useState(100000);
  const [inputTokens, setInputTokens] = useState(1000);
  const [outputTokens, setOutputTokens] = useState(500);

  const [currentId, setCurrentId] = useState(
    AI_MODELS[0].id
  );

  const [alternativeId, setAlternativeId] = useState(
    AI_MODELS[1].id
  );

  const [result, setResult] = useState<
    ReturnType<typeof calculateSavings> | null
  >(null);

  const currentModel = AI_MODELS.find(
    (model) => model.id === currentId
  )!;

  const alternativeModel = AI_MODELS.find(
    (model) => model.id === alternativeId
  )!;

  const inputClass =
    "mt-2 w-full rounded-xl border border-slate-700 bg-slate-950 p-3 text-white outline-none focus:border-emerald-400";

  function calculate() {
    const workload: Workload = {
      id: "1",
      name: "My AI workload",
      provider: currentModel.provider,
      modelId: currentModel.id,
      requestsPerMonth: requests,
      inputTokens,
      outputTokens,
      taskType: "chat",
      quality: "balanced",
      repeatedPrefixPercent: 0,
      batchablePercent: 0,
    };

    const currentCost = calculateMonthlyCost(
      workload,
      currentModel
    );

    const alternativeCost = calculateMonthlyCost(
      workload,
      alternativeModel
    );

    setResult(
      calculateSavings(currentCost, alternativeCost)
    );
  }

  const money = (value: number) =>
    value.toLocaleString("en-US", {
      style: "currency",
      currency: "USD",
    });

  return (
    <div className="mt-8 border-t border-slate-700 pt-8">

      <h3 className="text-2xl font-bold">
        AI Model Cost Comparison
      </h3>

      <p className="mt-2 text-sm text-slate-400">
        Select AI models and compare estimated API costs.
      </p>

      <form
        className="mt-6"
        onSubmit={(event) => {
          event.preventDefault();
          calculate();
        }}
      >

        <div className="grid gap-5 md:grid-cols-2">

          <label>
            Current AI Model

            <select
              value={currentId}
              onChange={(event) => {
                setCurrentId(event.target.value);
                setResult(null);
              }}
              className={inputClass}
            >
              {AI_MODELS.map((model) => (
                <option key={model.id} value={model.id}>
                  {model.provider} - {model.name}
                </option>
              ))}
            </select>

            <p className="mt-2 text-sm text-slate-400">
              Input: ${currentModel.inputPrice}/1M
              {" | "}
              Output: ${currentModel.outputPrice}/1M
            </p>

            <a
              href={currentModel.pricingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-block text-sm text-emerald-400"
            >
              Pricing source
            </a>
          </label>

          <label>
            Alternative AI Model

            <select
              value={alternativeId}
              onChange={(event) => {
                setAlternativeId(event.target.value);
                setResult(null);
              }}
              className={inputClass}
            >
              {AI_MODELS.map((model) => (
                <option key={model.id} value={model.id}>
                  {model.provider} - {model.name}
                </option>
              ))}
            </select>

            <p className="mt-2 text-sm text-slate-400">
              Input: ${alternativeModel.inputPrice}/1M
              {" | "}
              Output: ${alternativeModel.outputPrice}/1M
            </p>

            <a
              href={alternativeModel.pricingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-block text-sm text-emerald-400"
            >
              Pricing source
            </a>
          </label>

          {[
            {
              label: "Monthly requests",
              value: requests,
              set: setRequests,
            },
            {
              label: "Input tokens per request",
              value: inputTokens,
              set: setInputTokens,
            },
            {
              label: "Output tokens per request",
              value: outputTokens,
              set: setOutputTokens,
            },
          ].map((field) => (
            <label key={field.label}>
              {field.label}

              <input
                type="number"
                min="0"
                max="1000000000"
                step="1"
                required
                value={field.value}
                onChange={(event) => {
                  field.set(Number(event.target.value));
                  setResult(null);
                }}
                className={inputClass}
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
        <div aria-live="polite" className="mt-10">

          <h3 className="text-2xl font-bold">
            Your AI Cost Report
          </h3>

          <div className="mt-5 grid gap-4 md:grid-cols-2">

            {[
              {
                label: "Current Monthly Cost",
                value: result.currentMonthlyCost,
              },
              {
                label: "Alternative Monthly Cost",
                value: result.optimizedMonthlyCost,
              },
              {
                label: "Monthly Savings",
                value: result.monthlySavings,
              },
              {
                label: "Annual Savings",
                value: result.annualSavings,
              },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-slate-700 bg-slate-950 p-5"
              >
                <p className="text-sm text-slate-400">
                  {item.label}
                </p>

                <p
                  className={`mt-2 text-3xl font-bold ${
                    item.value < 0
                      ? "text-red-400"
                      : "text-emerald-400"
                  }`}
                >
                  {money(item.value)}
                </p>
              </div>
            ))}

          </div>

          <div className="mt-6 rounded-xl border border-slate-700 bg-slate-950 p-6">

            <h4 className="mb-6 text-xl font-semibold">
              Monthly Cost Comparison
            </h4>

            {[
              {
                name: currentModel.name,
                cost: result.currentMonthlyCost,
                color: "bg-blue-500",
              },
              {
                name: alternativeModel.name,
                cost: result.optimizedMonthlyCost,
                color: "bg-emerald-400",
              },
            ].map((item) => (
              <div key={item.color} className="mb-6">

                <div className="mb-2 flex justify-between gap-3 text-sm">
                  <span>{item.name}</span>
                  <span>{money(item.cost)}</span>
                </div>

                <div className="h-5 overflow-hidden rounded-full bg-slate-800">
                  <div
                    className={`h-full rounded-full ${item.color}`}
                    style={{
                      width: `${
                        (item.cost /
                          Math.max(
                            result.currentMonthlyCost,
                            result.optimizedMonthlyCost,
                            0.000001
                          )) *
                        100
                      }%`,
                    }}
                  />
                </div>

              </div>
            ))}

          </div>

          <div className="mt-6 rounded-xl border border-slate-700 bg-slate-950 p-6 text-center">

            <p
              className={`text-4xl font-bold ${
                result.monthlySavings < 0
                  ? "text-red-400"
                  : "text-emerald-400"
              }`}
            >
              {result.currentMonthlyCost === 0
                ? "N/A"
                : `${Math.abs(result.savingsPercent).toFixed(1)}%`}
            </p>

            <p className="mt-2 text-slate-300">
              {result.monthlySavings > 0
                ? "Potential cost reduction"
                : result.monthlySavings < 0
                ? "Estimated cost increase"
                : "No cost difference"}
            </p>

          </div>

          <div className="mt-6 rounded-xl border border-amber-500/30 bg-amber-500/10 p-5">

            <h4 className="font-semibold text-amber-400">
              Cost Comparison Notes
            </h4>

            <p className="mt-2 text-sm text-slate-300">
              {result.monthlySavings > 0
                ? `${alternativeModel.name} has a lower estimated token cost. Evaluate its quality and suitability before switching.`
                : result.monthlySavings < 0
                ? "Your current model has a lower estimated token cost."
                : "Both selected models have the same estimated cost."}
            </p>

            <p className="mt-3 text-sm text-slate-400">
              Estimates use catalog prices and exclude caching,
              batching, additional fees and usage-tier adjustments.
              Verify current provider pricing before making decisions.
            </p>

          </div>

        </div>
      )}

    </div>
  );
}
