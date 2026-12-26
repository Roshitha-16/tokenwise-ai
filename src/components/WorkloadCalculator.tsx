
"use client";

import { useEffect, useState } from "react";
import { AI_MODELS } from "../lib/models";
import { optimizeWorkload } from "../lib/cost-engine";
import RecommendationPanel from "./RecommendationPanel";
import SaveReportButton from "./SaveReportButton";
import AIWorkloadInput, {
  type ExtractedWorkload,
} from "./AIWorkloadInput";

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
  const [workloadName, setWorkloadName] =
    useState("My AI workload");

  const [reviewMessage, setReviewMessage] =
    useState("");

  // Restore saved calculator values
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
        // Use default values if storage is unavailable.
      }

      setReady(true);
    }, 0);

    return () => window.clearTimeout(timer);
  }, []);

  // Save calculator values automatically
  useEffect(() => {
    if (ready) {
      try {
        localStorage.setItem(
          STORAGE_KEY,
          JSON.stringify(form)
        );
      } catch {
        // Calculator remains usable without storage.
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

  const workload: Workload = {
    id: "1",
    name: workloadName,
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

  // Apply Gemini extraction results
  function handleAIExtraction(
    data: ExtractedWorkload
  ) {
    const matchedModel = AI_MODELS.find(
      (model) => model.id === data.modelId
    );

    const missingFields: string[] = [];

    if (!matchedModel) {
      missingFields.push("current model");
    }

    if (data.requestsPerMonth === null) {
      missingFields.push("monthly requests");
    }

    if (data.inputTokens === null) {
      missingFields.push("input tokens");
    }

    if (data.outputTokens === null) {
      missingFields.push("output tokens");
    }

    if (data.taskType === null) {
      missingFields.push("task type");
    }

    if (data.quality === null) {
      missingFields.push("quality requirement");
    }

    if (data.repeatedPrefixPercent === null) {
      missingFields.push("prompt caching");
    }

    if (data.batchablePercent === null) {
      missingFields.push("batch processing");
    }

    setForm((previous) => ({
      ...previous,

      currentId:
        matchedModel?.id ?? previous.currentId,

      requests:
        data.requestsPerMonth ?? previous.requests,

      inputTokens:
        data.inputTokens ?? previous.inputTokens,

      outputTokens:
        data.outputTokens ?? previous.outputTokens,

      taskType:
        data.taskType ?? previous.taskType,

      quality:
        data.quality ?? previous.quality,

      cachePercent:
        data.repeatedPrefixPercent ??
        previous.cachePercent,

      batchPercent:
        data.batchablePercent ??
        previous.batchPercent,
    }));

    setWorkloadName(
      data.name || "My AI workload"
    );

    setResult(null);
    setError("");

    if (missingFields.length > 0) {
      setReviewMessage(
        `AI extraction completed. Previous values were retained for: ${missingFields.join(
          ", "
        )}. Please confirm these fields and your alternative model before calculating.`
      );
    } else {
      setReviewMessage(
        "AI extraction completed. Review the extracted values, quality requirement and alternative model before calculating."
      );
    }
  }

  // Calculate workload optimization
  function calculate() {
    try {
      setError("");

      const values = [
        form.requests,
        form.inputTokens,
        form.outputTokens,
      ];

      if (
        values.some(
          (value) =>
            !Number.isFinite(value) ||
            value < 0 ||
            !Number.isInteger(value)
        )
      ) {
        throw new Error(
          "Enter valid non-negative whole numbers."
        );
      }

      if (
        form.requests > 1000000000 ||
        form.inputTokens > 10000000 ||
        form.outputTokens > 10000000
      ) {
        throw new Error(
          "Workload values exceed supported limits."
        );
      }

      const calculated = optimizeWorkload(
        workload,
        currentModel,
        alternativeModel
      );

      setResult(calculated);
    } catch (err) {
      setResult(null);

      setError(
        err instanceof Error
          ? err.message
          : "Please check your workload values."
      );
    }
  }

  function resetCalculator() {
    setForm({ ...initialForm });
    setResult(null);
    setError("");
    setReviewMessage("");
    setWorkloadName("My AI workload");
  }

  const maximumCost = result
    ? Math.max(
        result.currentMonthlyCost,
        result.optimizedMonthlyCost,
        1
      )
    : 1;

  return (
    <div className="mt-8 border-t border-slate-800 pt-8">

      {/* AI Workload Extraction */}

      <AIWorkloadInput
        onExtract={handleAIExtraction}
      />

      {reviewMessage && (
        <div
          role="status"
          className="mb-6 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-sm text-emerald-300"
        >
          {reviewMessage}
        </div>
      )}

      {/* Manual Workload Calculator */}

      <h3 className="text-2xl font-bold text-white">
        AI Workload Optimizer
      </h3>

      <p className="mt-2 text-sm text-slate-400">
        Review your workload, compare AI models and
        discover potential cost savings.
      </p>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          calculate();
        }}
        className="mt-6 space-y-6"
      >

        {/* Workload Name */}

        <label className="block text-sm font-medium text-slate-300">
          Workload Name

          <input
            type="text"
            value={workloadName}
            maxLength={150}
            onChange={(e) => {
              setWorkloadName(e.target.value);
              setResult(null);
            }}
            className={inputClass}
          />
        </label>

        {/* Model Selection */}

        <div className="grid gap-5 md:grid-cols-2">

          <div>
            <label className="block text-sm font-medium text-slate-300">
              Current AI Model

              <select
                value={form.currentId}
                onChange={(e) =>
                  update("currentId", e.target.value)
                }
                className={inputClass}
              >
                {AI_MODELS.map((model) => (
                  <option
                    key={model.id}
                    value={model.id}
                  >
                    {model.provider} - {model.name}
                  </option>
                ))}
              </select>
            </label>

            <div className="mt-3 rounded-xl bg-slate-800/60 p-3 text-xs text-slate-400">

              <p>
                Input: {money(currentModel.inputPrice)}
                {" "}/ 1M tokens
              </p>

              <p className="mt-1">
                Output: {money(currentModel.outputPrice)}
                {" "}/ 1M tokens
              </p>

              <a
                href={currentModel.pricingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-block text-emerald-400 hover:underline"
              >
                View pricing source
              </a>

              <p className="mt-1">
                Catalog date: {currentModel.checkedDate}
              </p>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300">
              Alternative AI Model

              <select
                value={form.alternativeId}
                onChange={(e) =>
                  update(
                    "alternativeId",
                    e.target.value
                  )
                }
                className={inputClass}
              >
                {AI_MODELS.map((model) => (
                  <option
                    key={model.id}
                    value={model.id}
                  >
                    {model.provider} - {model.name}
                  </option>
                ))}
              </select>
            </label>

            <div className="mt-3 rounded-xl bg-slate-800/60 p-3 text-xs text-slate-400">

              <p>
                Input:{" "}
                {money(alternativeModel.inputPrice)}
                {" "}/ 1M tokens
              </p>

              <p className="mt-1">
                Output:{" "}
                {money(alternativeModel.outputPrice)}
                {" "}/ 1M tokens
              </p>

              <a
                href={alternativeModel.pricingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-block text-emerald-400 hover:underline"
              >
                View pricing source
              </a>

              <p className="mt-1">
                Catalog date:{" "}
                {alternativeModel.checkedDate}
              </p>
            </div>
          </div>
        </div>

        {/* Usage Inputs */}

        <div className="grid gap-5 md:grid-cols-3">

          <label className="block text-sm font-medium text-slate-300">
            Monthly Requests

            <input
              type="number"
              min="0"
              max="1000000000"
              step="1"
              required
              value={form.requests}
              onChange={(e) =>
                update(
                  "requests",
                  Number(e.target.value)
                )
              }
              className={inputClass}
            />
          </label>

          <label className="block text-sm font-medium text-slate-300">
            Input Tokens per Request

            <input
              type="number"
              min="0"
              max="10000000"
              step="1"
              required
              value={form.inputTokens}
              onChange={(e) =>
                update(
                  "inputTokens",
                  Number(e.target.value)
                )
              }
              className={inputClass}
            />
          </label>

          <label className="block text-sm font-medium text-slate-300">
            Output Tokens per Request

            <input
              type="number"
              min="0"
              max="10000000"
              step="1"
              required
              value={form.outputTokens}
              onChange={(e) =>
                update(
                  "outputTokens",
                  Number(e.target.value)
                )
              }
              className={inputClass}
            />
          </label>

        </div>

        {/* Task and Quality */}

        <div className="grid gap-5 md:grid-cols-2">

          <label className="block text-sm font-medium text-slate-300">
            Task Type

            <select
              value={form.taskType}
              onChange={(e) =>
                update(
                  "taskType",
                  e.target.value as TaskType
                )
              }
              className={inputClass}
            >
              <option value="chat">
                Chat / Customer Support
              </option>

              <option value="classification">
                Classification
              </option>

              <option value="summarization">
                Summarization
              </option>

              <option value="code">
                Code Generation
              </option>

              <option value="rag">
                Retrieval-Augmented Generation
              </option>

              <option value="agentic">
                Agentic AI
              </option>
            </select>
          </label>

          <label className="block text-sm font-medium text-slate-300">
            Quality Requirement

            <select
              value={form.quality}
              onChange={(e) =>
                update(
                  "quality",
                  e.target.value as QualityRequirement
                )
              }
              className={inputClass}
            >
              <option value="frontier">
                Frontier Quality
              </option>

              <option value="balanced">
                Balanced Quality and Cost
              </option>

              <option value="cheapest">
                Lowest Possible Cost
              </option>
            </select>
          </label>

        </div>

        {/* Advanced Optimization */}

        <section className="rounded-2xl border border-slate-700 bg-slate-900 p-5">

          <h4 className="text-lg font-semibold text-white">
            Advanced Cost Optimization
          </h4>

          <p className="mt-2 text-sm text-slate-400">
            Configure additional cost-saving strategies.
          </p>

          {/* Prompt Caching */}

          <div className="mt-6">

            <label className="block text-sm text-slate-300">

              <span className="flex justify-between">
                <span>Repeated Prompt Prefix</span>

                <span className="font-bold text-emerald-400">
                  {form.cachePercent}%
                </span>
              </span>

              <input
                type="range"
                min="0"
                max="100"
                step="1"
                value={form.cachePercent}
                onChange={(e) =>
                  update(
                    "cachePercent",
                    Number(e.target.value)
                  )
                }
                className="mt-4 w-full accent-emerald-400"
              />

            </label>

            <div className="mt-1 flex justify-between text-xs text-slate-500">
              <span>0%</span>
              <span>100%</span>
            </div>

            <p className="mt-3 text-xs text-slate-400">
              {alternativeModel.cacheReadPrice !==
              undefined
                ? `Cached input price: ${money(
                    alternativeModel.cacheReadPrice
                  )} per million tokens.`
                : "Caching pricing is unavailable for the selected alternative model."}
            </p>

          </div>

          {/* Batch Processing */}

          <div className="mt-7">

            <label className="block text-sm text-slate-300">

              <span className="flex justify-between">
                <span>Batchable Requests</span>

                <span className="font-bold text-emerald-400">
                  {form.batchPercent}%
                </span>
              </span>

              <input
                type="range"
                min="0"
                max="100"
                step="1"
                value={form.batchPercent}
                onChange={(e) =>
                  update(
                    "batchPercent",
                    Number(e.target.value)
                  )
                }
                className="mt-4 w-full accent-emerald-400"
              />

            </label>

            <div className="mt-1 flex justify-between text-xs text-slate-500">
              <span>0%</span>
              <span>100%</span>
            </div>

            <p className="mt-3 text-xs text-slate-400">
              {alternativeModel.batchDiscount !==
              undefined
                ? `Batch processing discount: ${
                    alternativeModel.batchDiscount * 100
                  }%.`
                : "Batch pricing is unavailable for the selected alternative model."}
            </p>

          </div>

          <p className="mt-5 rounded-lg bg-slate-800 p-3 text-xs text-slate-400">
            The optimizer uses the larger supported
            caching or batch discount instead of
            combining both. Caching estimates assume
            successful cache hits and exclude cache
            creation and storage charges.
          </p>

        </section>

        {/* Calculate and Reset */}

        <div className="flex flex-col gap-3 sm:flex-row">

          <button
            type="submit"
            className="flex-1 rounded-xl bg-emerald-400 px-6 py-3 font-bold text-slate-950 transition hover:bg-emerald-300"
          >
            Calculate Optimized Savings
          </button>

          <button
            type="button"
            onClick={resetCalculator}
            className="rounded-xl border border-slate-700 px-6 py-3 font-semibold text-slate-300 transition hover:bg-slate-800"
          >
            Reset Calculator
          </button>

        </div>

      </form>

      {/* Error Message */}

      {error && (
        <div
          role="alert"
          className="mt-5 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-red-300"
        >
          {error}
        </div>
      )}

      {/* Optimization Results */}

      {result && (
        <section
          aria-live="polite"
          className="mt-10 space-y-8"
        >

          <div>
            <h3 className="text-2xl font-bold text-white">
              Optimization Report
            </h3>

            <p className="mt-2 text-sm text-slate-400">
              Estimated costs and potential savings for{" "}
              {workloadName}.
            </p>
          </div>

          {/* Summary Cards */}

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">

            <div className="rounded-2xl border border-slate-700 bg-slate-900 p-5">

              <p className="text-sm text-slate-400">
                Current Monthly Cost
              </p>

              <p className="mt-3 text-2xl font-bold text-white">
                {money(result.currentMonthlyCost)}
              </p>

            </div>

            <div className="rounded-2xl border border-slate-700 bg-slate-900 p-5">

              <p className="text-sm text-slate-400">
                Optimized Monthly Cost
              </p>

              <p className="mt-3 text-2xl font-bold text-white">
                {money(result.optimizedMonthlyCost)}
              </p>

            </div>

            <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-5">

              <p className="text-sm text-slate-400">
                Monthly Savings
              </p>

              <p
                className={`mt-3 text-2xl font-bold ${
                  result.monthlySavings >= 0
                    ? "text-emerald-400"
                    : "text-red-400"
                }`}
              >
                {money(result.monthlySavings)}
              </p>

            </div>

            <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-5">

              <p className="text-sm text-slate-400">
                Annual Savings
              </p>

              <p
                className={`mt-3 text-2xl font-bold ${
                  result.annualSavings >= 0
                    ? "text-emerald-400"
                    : "text-red-400"
                }`}
              >
                {money(result.annualSavings)}
              </p>

            </div>

          </div>

          {/* Cost Comparison Chart */}

          <div className="rounded-2xl border border-slate-700 bg-slate-900 p-6">

            <h4 className="text-lg font-bold text-white">
              Monthly Cost Comparison
            </h4>

            <div className="mt-6">

              <div className="flex justify-between gap-3 text-sm text-slate-300">

                <span>{currentModel.name}</span>

                <span>
                  {money(result.currentMonthlyCost)}
                </span>

              </div>

              <div className="mt-3 h-5 overflow-hidden rounded-full bg-slate-800">

                <div
                  className="h-full rounded-full bg-blue-500"
                  style={{
                    width: `${
                      (result.currentMonthlyCost /
                        maximumCost) *
                      100
                    }%`,
                  }}
                />

              </div>

            </div>

            <div className="mt-6">

              <div className="flex justify-between gap-3 text-sm text-slate-300">

                <span>{alternativeModel.name}</span>

                <span>
                  {money(result.optimizedMonthlyCost)}
                </span>

              </div>

              <div className="mt-3 h-5 overflow-hidden rounded-full bg-slate-800">

                <div
                  className="h-full rounded-full bg-emerald-400"
                  style={{
                    width: `${
                      (result.optimizedMonthlyCost /
                        maximumCost) *
                      100
                    }%`,
                  }}
                />

              </div>

            </div>

          </div>

          {/* Savings Breakdown */}

          <div className="rounded-2xl border border-slate-700 bg-slate-900 p-6">

            <h4 className="text-lg font-bold text-white">
              Savings Breakdown
            </h4>

            <div className="mt-5 space-y-4">

              {[
                {
                  name: "Model Switching",
                  value: result.downgradeSavings,
                },
                {
                  name: "Prompt Caching",
                  value: result.cachingSavings,
                },
                {
                  name: "Batch Processing",
                  value: result.batchSavings,
                },
              ].map((item) => (

                <div
                  key={item.name}
                  className="flex items-center justify-between rounded-xl bg-slate-800 p-4"
                >

                  <span className="text-sm text-slate-300">
                    {item.name}
                  </span>

                  <span
                    className={`font-semibold ${
                      item.value >= 0
                        ? "text-emerald-400"
                        : "text-red-400"
                    }`}
                  >
                    {money(item.value)}
                  </span>

                </div>

              ))}

            </div>

          </div>

          {/* Savings Percentage */}

          <div className="rounded-2xl border border-slate-700 bg-slate-900 p-6 text-center">

            <p className="text-sm text-slate-400">
              Estimated Cost Impact
            </p>

            <p
              className={`mt-3 text-5xl font-bold ${
                result.monthlySavings >= 0
                  ? "text-emerald-400"
                  : "text-red-400"
              }`}
            >
              {result.currentMonthlyCost === 0
                ? "N/A"
                : `${Math.abs(
                    result.savingsPercent
                  ).toFixed(1)}%`}
            </p>

            <p className="mt-3 text-slate-300">
              {result.monthlySavings > 0
                ? "Estimated cost reduction"
                : result.monthlySavings < 0
                ? "Estimated cost increase"
                : "No cost difference"}
            </p>

            <p className="mt-3 text-sm text-slate-400">
              Strategy: {result.strategy}
            </p>

          </div>

          {/* Intelligent Recommendations */}

          <RecommendationPanel
            workload={workload}
            currentModel={currentModel}
          />

          <SaveReportButton
            key={JSON.stringify([workload, alternativeModel.id])}
            workload={workload}
            alternativeModelId={alternativeModel.id}
          />

          {/* Business Insights */}

          <div className="rounded-2xl border border-slate-700 bg-slate-900 p-6">

            <h4 className="text-lg font-bold text-white">
              Business Insights
            </h4>

            <div className="mt-4 space-y-3 text-sm text-slate-300">

              {result.monthlySavings > 0 && (
                <p>
                  Your selected optimization could
                  save approximately{" "}
                  <strong className="text-emerald-400">
                    {money(result.monthlySavings)}
                  </strong>{" "}
                  every month.
                </p>
              )}

              {result.monthlySavings < 0 && (
                <p className="text-amber-300">
                  The selected alternative increases
                  your estimated monthly cost.
                  Consider another model.
                </p>
              )}

              {result.currentMonthlyCost > 1000 && (
                <p>
                  Your workload may benefit from
                  negotiated pricing or committed
                  capacity options through providers
                  such as Meterline, subject to
                  eligibility and actual contract terms.
                </p>
              )}

              {result.monthlySavings >= 0 &&
                result.monthlySavings < 50 && (
                  <p>
                    Estimated savings are limited.
                    Consider reviewing token usage,
                    model selection and request volume.
                  </p>
                )}

              <p>
                Evaluate model accuracy, latency,
                reliability and task suitability
                before migrating production workloads.
              </p>

            </div>

          </div>

          {/* Disclaimer */}

          <div className="rounded-xl border border-slate-800 bg-slate-950 p-4 text-xs leading-relaxed text-slate-500">

            All costs are estimates in USD based on
            the configured model pricing catalog.
            Actual provider charges, taxes, cache
            behavior, usage limits and contract
            discounts may differ. Recommendations
            are heuristic and do not guarantee
            equivalent model quality or savings.

          </div>

        </section>
      )}

    </div>
  );
}
