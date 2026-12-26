
"use client";

import { useEffect, useState } from "react";
import { AI_MODELS } from "../lib/models";
import { optimizeWorkload } from "../lib/cost-engine";
import RecommendationPanel from "./RecommendationPanel";

import type {
  Workload,
  TaskType,
  QualityRequirement,
} from "../types/workload";

const STORAGE_KEY = "tokenwise-workload";

const initialForm = {
  requests: 100000,
  inputTokens: 1000,
  outputTokens: 500,
  currentId: AI_MODELS[1].id,
  alternativeId: AI_MODELS[2].id,
  taskType: "chat" as TaskType,
  quality: "balanced" as QualityRequirement,
  cachePercent: 0,
  batchPercent: 0,
};

export default function WorkloadCalculator() {
  const [form, setForm] = useState(initialForm);
  const [ready, setReady] = useState(false);

  const [result, setResult] = useState<
    ReturnType<typeof optimizeWorkload> | null
  >(null);

  const [error, setError] = useState("");

  // Restore saved workload.
  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        const saved = localStorage.getItem(STORAGE_KEY);

        if (saved) {
          const parsed = JSON.parse(saved);

          setForm({
            ...initialForm,
            ...parsed,
          });
        }
      } catch {
        // Use default values if saved data is unavailable.
      }

      setReady(true);
    }, 0);

    return () => window.clearTimeout(timer);
  }, []);

  // Save workload whenever inputs change.
  useEffect(() => {
    if (ready) {
      try {
        localStorage.setItem(
          STORAGE_KEY,
          JSON.stringify(form)
        );
      } catch {
        // Calculator remains usable without local storage.
      }
    }
  }, [form, ready]);

  function update<K extends keyof typeof initialForm>(
    key: K,
    value: (typeof initialForm)[K]
  ) {
    setForm((previous) => ({
      ...previous,
      [key]: value,
    }));

    setResult(null);
    setError("");
  }

  const currentModel =
    AI_MODELS.find(
      (model) => model.id === form.currentId
    ) ?? AI_MODELS[0];

  const alternativeModel =
    AI_MODELS.find(
      (model) => model.id === form.alternativeId
    ) ?? AI_MODELS[0];

  const inputClass =
    "mt-2 w-full rounded-xl border border-slate-700 bg-slate-950 p-3 text-white outline-none focus:border-emerald-400";

  const money = (value: number) =>
    value.toLocaleString("en-US", {
      style: "currency",
      currency: "USD",
    });

  // Build workload from form values.
  const workload: Workload = {
    id: "1",
    name: "My AI workload",
    provider: currentModel.provider,
    modelId: currentModel.id,
    requestsPerMonth: form.requests,
    inputTokens: form.inputTokens,
    outputTokens: form.outputTokens,
    taskType: form.taskType,
    quality: form.quality,
    repeatedPrefixPercent: form.cachePercent,
    batchablePercent: form.batchPercent,
  };

  // Calculate optimization report.
  function calculate() {
    try {
      setError("");

      const report = optimizeWorkload(
        workload,
        currentModel,
        alternativeModel
      );

      setResult(report);
    } catch {
      setResult(null);

      setError(
        "Please check your workload values and try again."
      );
    }
  }

  return (
    <div className="mt-8 border-t border-slate-700 pt-8">

      <h3 className="text-2xl font-bold">
        AI Workload Optimizer
      </h3>

      <p className="mt-2 text-sm text-slate-400">
        Compare AI models, discover optimization
        opportunities and explore intelligent
        recommendations.
      </p>

      <form
        className="mt-6"
        onSubmit={(event) => {
          event.preventDefault();
          calculate();
        }}
      >

        {/* Model Selection */}

        <div className="grid gap-5 md:grid-cols-2">

          <div>
            <label htmlFor="current-model">
              Current AI Model
            </label>

            <select
              id="current-model"
              value={currentModel.id}
              onChange={(event) =>
                update("currentId", event.target.value)
              }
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
              className="text-sm text-emerald-400"
            >
              Pricing source
            </a>
          </div>

          <div>
            <label htmlFor="alternative-model">
              Alternative AI Model
            </label>

            <select
              id="alternative-model"
              value={alternativeModel.id}
              onChange={(event) =>
                update("alternativeId", event.target.value)
              }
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
              className="text-sm text-emerald-400"
            >
              Pricing source
            </a>
          </div>

          {/* Workload Inputs */}

          <label>
            Monthly requests

            <input
              type="number"
              min="0"
              max="1000000000"
              step="1"
              required
              value={form.requests}
              onChange={(event) =>
                update(
                  "requests",
                  Number(event.target.value)
                )
              }
              className={inputClass}
            />
          </label>

          <label>
            Input tokens per request

            <input
              type="number"
              min="0"
              max="10000000"
              step="1"
              required
              value={form.inputTokens}
              onChange={(event) =>
                update(
                  "inputTokens",
                  Number(event.target.value)
                )
              }
              className={inputClass}
            />
          </label>

          <label>
            Output tokens per request

            <input
              type="number"
              min="0"
              max="10000000"
              step="1"
              required
              value={form.outputTokens}
              onChange={(event) =>
                update(
                  "outputTokens",
                  Number(event.target.value)
                )
              }
              className={inputClass}
            />
          </label>

          {/* Task Type */}

          <label>
            Task Type

            <select
              value={form.taskType}
              onChange={(event) =>
                update(
                  "taskType",
                  event.target.value as TaskType
                )
              }
              className={inputClass}
            >
              <option value="chat">
                Chat Assistant
              </option>

              <option value="classification">
                Classification / Extraction
              </option>

              <option value="summarization">
                Summarization
              </option>

              <option value="code">
                Code Generation
              </option>

              <option value="rag">
                RAG / Q&A
              </option>

              <option value="agentic">
                Agentic / Multi-step
              </option>
            </select>
          </label>

          {/* Quality Requirement */}

          <label className="md:col-span-2">
            Quality Requirement

            <select
              value={form.quality}
              onChange={(event) =>
                update(
                  "quality",
                  event.target.value as QualityRequirement
                )
              }
              className={inputClass}
            >
              <option value="frontier">
                Must stay frontier
              </option>

              <option value="balanced">
                Good enough is fine
              </option>

              <option value="cheapest">
                Cheapest that works
              </option>
            </select>
          </label>

        </div>

        {/* Advanced Optimization */}

        <div className="mt-8 rounded-2xl border border-slate-700 bg-slate-950 p-6">

          <h4 className="text-xl font-bold text-emerald-400">
            Advanced Cost Optimization
          </h4>

          {/* Prompt Caching */}

          <div className="mt-6">

            <div className="flex justify-between">

              <label htmlFor="cache">
                Prompt Caching
              </label>

              <span className="font-bold text-emerald-400">
                {form.cachePercent}%
              </span>

            </div>

            <input
              id="cache"
              type="range"
              min="0"
              max="100"
              step="5"
              value={form.cachePercent}
              onChange={(event) =>
                update(
                  "cachePercent",
                  Number(event.target.value)
                )
              }
              className="mt-4 w-full accent-emerald-400"
            />

            <p className="mt-2 text-sm text-slate-400">
              Percentage of input tokens assumed to be
              repeated and successfully served from cache.
            </p>

            <p className="mt-2 text-xs text-slate-400">
              {alternativeModel.cacheReadPrice !== undefined
                ? `Cache read price: $${alternativeModel.cacheReadPrice}/1M tokens`
                : "Caching pricing is unavailable for this model."}
            </p>

          </div>

          {/* Batch Processing */}

          <div className="mt-8">

            <div className="flex justify-between">

              <label htmlFor="batch">
                Batch Processing
              </label>

              <span className="font-bold text-emerald-400">
                {form.batchPercent}%
              </span>

            </div>

            <input
              id="batch"
              type="range"
              min="0"
              max="100"
              step="5"
              value={form.batchPercent}
              onChange={(event) =>
                update(
                  "batchPercent",
                  Number(event.target.value)
                )
              }
              className="mt-4 w-full accent-emerald-400"
            />

            <p className="mt-2 text-sm text-slate-400">
              Percentage of requests that can be
              processed asynchronously.
            </p>

            <p className="mt-2 text-xs text-slate-400">
              {alternativeModel.batchDiscount !== undefined
                ? `Available batch discount: ${alternativeModel.batchDiscount * 100}%`
                : "Batch discount pricing is unavailable for this model."}
            </p>

          </div>

          <p className="mt-5 text-xs text-slate-400">
            The engine selects the larger supported
            caching or batch discount rather than adding
            both together.
          </p>

        </div>

        {/* Action Buttons */}

        <button
          type="submit"
          className="mt-6 w-full rounded-xl bg-emerald-400 p-4 font-bold text-slate-950 hover:bg-emerald-300"
        >
          Calculate Optimized Savings
        </button>

        <button
          type="button"
          onClick={() => {
            setForm(initialForm);
            setResult(null);
            setError("");
          }}
          className="mt-3 w-full rounded-xl border border-slate-700 p-3 text-slate-300 hover:bg-slate-800"
        >
          Reset Workload
        </button>

        {error && (
          <p role="alert" className="mt-4 text-red-400">
            {error}
          </p>
        )}

      </form>

      {/* Results Dashboard */}

      {result && (
        <div aria-live="polite" className="mt-10">

          <h3 className="text-3xl font-bold">
            Your Optimization Report
          </h3>

          <div className="mt-6 grid gap-4 md:grid-cols-2">

            {[
              {
                label: "Current Monthly Cost",
                value: result.currentMonthlyCost,
              },
              {
                label: "Optimized Monthly Cost",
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

          {/* Cost Comparison Chart */}

          <div className="mt-6 rounded-xl border border-slate-700 bg-slate-950 p-6">

            <h4 className="text-xl font-semibold">
              Monthly Cost Comparison
            </h4>

            {[
              {
                name: currentModel.name,
                value: result.currentMonthlyCost,
                color: "bg-blue-500",
              },
              {
                name: alternativeModel.name,
                value: result.optimizedMonthlyCost,
                color: "bg-emerald-400",
              },
            ].map((item) => (
              <div key={item.color} className="mt-6">

                <div className="mb-2 flex justify-between gap-3 text-sm">

                  <span>{item.name}</span>

                  <span>{money(item.value)}</span>

                </div>

                <div className="h-5 overflow-hidden rounded-full bg-slate-800">

                  <div
                    className={`h-full rounded-full ${item.color}`}
                    style={{
                      width: `${
                        (item.value /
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

          {/* Savings Breakdown */}

          <div className="mt-6 rounded-xl border border-slate-700 bg-slate-950 p-6">

            <h4 className="text-xl font-semibold">
              Savings Breakdown
            </h4>

            {[
              {
                label: "Model Switching",
                value: result.downgradeSavings,
              },
              {
                label: "Prompt Caching",
                value: result.cachingSavings,
              },
              {
                label: "Batch Processing",
                value: result.batchSavings,
              },
            ].map((item) => (
              <div
                key={item.label}
                className="flex justify-between border-b border-slate-800 py-4"
              >

                <span className="text-slate-300">
                  {item.label}
                </span>

                <span
                  className={
                    item.value < 0
                      ? "font-bold text-red-400"
                      : "font-bold text-emerald-400"
                  }
                >
                  {money(item.value)}
                </span>

              </div>
            ))}

            <p className="mt-4 text-xs text-slate-400">
              Smart routing and committed capacity are
              calculated separately in the recommendation
              dashboard below to avoid double-counting.
            </p>

          </div>

          {/* Optimization Summary */}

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
                : `${Math.abs(
                    result.savingsPercent
                  ).toFixed(1)}%`}
            </p>

            <p className="mt-2 text-slate-300">
              {result.monthlySavings > 0
                ? "Potential cost reduction"
                : result.monthlySavings < 0
                ? "Estimated cost increase"
                : "No cost difference"}
            </p>

            <p className="mt-4 text-sm text-slate-400">
              Selected strategy: {result.strategy}
            </p>

          </div>

          {/* Intelligent Recommendation Dashboard */}

          <RecommendationPanel
            currentModel={currentModel}
            workload={workload}
          />

          {/* Optimization Insights */}

          <div className="mt-6 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-6">

            <h4 className="font-bold text-emerald-400">
              Optimization Insights
            </h4>

            <p className="mt-3 text-slate-300">
              {result.monthlySavings > 0
                ? `Your selected alternative could save ${money(
                    result.monthlySavings
                  )} per month under the stated assumptions.`
                : "The selected alternative does not reduce your estimated costs."}
            </p>

            {result.monthlySavings > 1000 && (
              <p className="mt-4 text-emerald-400">
                Explore Meterline committed-capacity
                options for additional potential savings.
              </p>
            )}

            {result.monthlySavings < 50 && (
              <p className="mt-4 text-slate-300">
                This comparison offers limited savings.
                Consider keeping your current model or
                reviewing the recommended alternatives.
              </p>
            )}

            <p className="mt-4 text-xs text-slate-400">
              Automatic recommendations use rule-based
              quality tiers. Manual model comparisons
              are not restricted by these tiers.
              Cache estimates assume successful hits
              and exclude cache-write and storage charges.
              Validate model quality, context limits
              and current prices before switching.
            </p>

          </div>

        </div>
      )}

    </div>
  );
}
