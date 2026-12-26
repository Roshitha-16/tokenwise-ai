
"use client";

import { useState } from "react";
import {
  Save,
  Loader2,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

import type { Workload } from "../types/workload";

interface SaveReportButtonProps {
  workload: Workload;
  alternativeModelId: string;
}

export default function SaveReportButton({
  workload,
  alternativeModelId,
}: SaveReportButtonProps) {
  const [saving, setSaving] = useState(false);
  const [reportId, setReportId] = useState("");
  const [error, setError] = useState("");

  async function saveReport() {
    if (saving || reportId) return;

    setSaving(true);
    setError("");

    try {
      const response = await fetch("/api/reports", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: workload.name,
          currentModelId: workload.modelId,
          alternativeModelId,
          requestsPerMonth: workload.requestsPerMonth,
          inputTokens: workload.inputTokens,
          outputTokens: workload.outputTokens,
          taskType: workload.taskType,
          quality: workload.quality,
          repeatedPrefixPercent:
            workload.repeatedPrefixPercent,
          batchablePercent: workload.batchablePercent,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success || !data.report?.id) {
        throw new Error(
          data.error || "Unable to save the report."
        );
      }

      setReportId(data.report.id);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="rounded-2xl border border-slate-700 bg-slate-900 p-6">
      <h3 className="text-xl font-semibold text-white">
        Save Your Optimization Report
      </h3>

      <p className="mt-2 text-sm text-slate-400">
        Store your workload details, estimated costs,
        and potential savings securely in the database.
      </p>

      <button
        type="button"
        onClick={saveReport}
        disabled={saving || Boolean(reportId)}
        className="mt-5 flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-6 py-3 font-semibold text-slate-950 transition hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {saving ? (
          <>
            <Loader2 className="h-5 w-5 animate-spin" />
            Saving Report...
          </>
        ) : reportId ? (
          <>
            <CheckCircle2 className="h-5 w-5" />
            Report Saved
          </>
        ) : (
          <>
            <Save className="h-5 w-5" />
            Save Report
          </>
        )}
      </button>

      {reportId && (
        <div
          role="status"
          className="mt-4 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4"
        >
          <p className="flex items-center gap-2 font-medium text-emerald-400">
            <CheckCircle2 className="h-5 w-5" />
            Report saved successfully!
          </p>

          <p className="mt-2 break-all text-xs text-slate-400">
            Report ID: {reportId}
          </p>
        </div>
      )}

      {error && (
        <div
          role="alert"
          className="mt-4 flex items-center gap-2 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-400"
        >
          <AlertCircle className="h-5 w-5 shrink-0" />
          {error}
        </div>
      )}
    </div>
  );
}
