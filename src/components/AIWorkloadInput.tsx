
"use client";

import { useState } from "react";
import { Sparkles, Loader2, CheckCircle2 } from "lucide-react";
import type {
  TaskType,
  QualityRequirement,
} from "../types/workload";

export interface ExtractedWorkload {
  name: string;
  modelId: string | null;
  requestsPerMonth: number | null;
  inputTokens: number | null;
  outputTokens: number | null;
  taskType: TaskType | null;
  quality: QualityRequirement | null;
  repeatedPrefixPercent: number | null;
  batchablePercent: number | null;
  assumptions: string[];
}

interface Props {
  onExtract: (workload: ExtractedWorkload) => void;
}

export default function AIWorkloadInput({ onExtract }: Props) {
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [extracted, setExtracted] =
    useState<ExtractedWorkload | null>(null);

  const example =
    "We use Claude Opus 5.6 for customer support with 100000 monthly requests, 1000 input tokens and 500 output tokens per request. 40 percent of input tokens are cached and 60 percent of requests can be batched.";

  async function extractWorkload() {
    setError("");
    setExtracted(null);

    if (description.trim().length < 10) {
      setError("Please enter a detailed workload description.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("/api/extract", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ description }),
      });

      const data = await response.json();

      if (!response.ok || !data.success || !data.workload) {
        throw new Error(data.error || "Extraction failed.");
      }

      setExtracted(data.workload);
      onExtract(data.workload);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to extract workload. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="mb-8 rounded-2xl border border-emerald-500/30 bg-slate-900 p-6">
      <div className="flex items-center gap-3">
        <Sparkles className="text-emerald-400" size={26} />
        <h3 className="text-xl font-bold text-white">
          AI-Powered Workload Extraction
        </h3>
      </div>

      <p className="mt-2 text-sm text-slate-400">
        Describe your AI usage in natural language.
        Gemini will extract the workload details and
        populate your calculator.
      </p>

      <textarea
        value={description}
        onChange={(e) => {
          setDescription(e.target.value);
          setExtracted(null);
          setError("");
        }}
        disabled={loading}
        maxLength={5000}
        rows={6}
        placeholder="Describe your AI model, monthly requests, token usage and workload requirements..."
        className="mt-5 w-full resize-y rounded-xl border border-slate-700 bg-slate-950 p-4 text-white outline-none focus:border-emerald-400"
      />

      <div className="mt-2 flex items-center justify-between">
        <button
          type="button"
          disabled={loading}
          onClick={() => {
            setDescription(example);
            setExtracted(null);
            setError("");
          }}
          className="text-sm text-emerald-400 hover:underline disabled:opacity-50"
        >
          Try an example
        </button>

        <span className="text-xs text-slate-500">
          {description.length}/5000
        </span>
      </div>

      <button
        type="button"
        disabled={loading || description.trim().length < 10}
        onClick={extractWorkload}
        className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-400 px-5 py-3 font-semibold text-slate-950 transition hover:bg-emerald-300 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {loading ? (
          <>
            <Loader2 className="animate-spin" size={20} />
            Analyzing workload...
          </>
        ) : (
          <>
            <Sparkles size={20} />
            Extract Workload with AI
          </>
        )}
      </button>

      {error && (
        <div
          role="alert"
          className="mt-4 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-300"
        >
          {error}
        </div>
      )}

      {extracted && (
        <div
          aria-live="polite"
          className="mt-5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4"
        >
          <div className="flex items-center gap-2 text-emerald-400">
            <CheckCircle2 size={20} />
            <span className="font-semibold">
              Workload extracted successfully
            </span>
          </div>

          <p className="mt-2 text-sm text-slate-300">
            {extracted.name}
          </p>

          {extracted.assumptions.length > 0 && (
            <div className="mt-4">
              <h4 className="font-semibold text-white">
                AI Assumptions
              </h4>

              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-300">
                {extracted.assumptions.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </div>
          )}

          <p className="mt-4 text-xs text-slate-400">
            Review all extracted values before calculating.
            Missing information must be confirmed manually.
          </p>
        </div>
      )}

      <p className="mt-4 text-center text-xs text-slate-500">
        Powered by Google Gemini
      </p>
    </section>
  );
}
