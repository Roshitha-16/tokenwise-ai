
"use client";

import { useState } from "react";
import {
  Save,
  Loader2,
  CheckCircle2,
  AlertCircle,
  Mail,
  Send,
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

  const [email, setEmail] = useState("");
  const [sending, setSending] = useState(false);
  const [emailSuccess, setEmailSuccess] = useState("");
  const [emailError, setEmailError] = useState("");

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

      if (
        !response.ok ||
        !data.success ||
        !data.report?.id
      ) {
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

  async function sendReport() {
    if (sending || !reportId || emailSuccess) return;

    setEmailError("");
    setEmailSuccess("");

    const recipient = email.trim();

    if (!recipient) {
      setEmailError("Please enter your email address.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(recipient)) {
      setEmailError("Please enter a valid email address.");
      return;
    }

    setSending(true);

    try {
      const response = await fetch("/api/email", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: recipient,
          reportId,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.error || "Unable to send the report."
        );
      }

      setEmailSuccess(
        "Report email submitted successfully. Check your inbox."
      );
    } catch (err) {
      setEmailError(
        err instanceof Error
          ? err.message
          : "Unable to send the email. Please try again."
      );
    } finally {
      setSending(false);
    }
  }

  return (
    <section className="space-y-6 rounded-2xl border border-slate-700 bg-slate-900 p-6">

      {/* Save Report Section */}

      <div>
        <h3 className="flex items-center gap-2 text-xl font-semibold text-white">
          <Save className="h-5 w-5 text-emerald-400" />
          Save Your Optimization Report
        </h3>

        <p className="mt-2 text-sm text-slate-400">
          Store your workload details, estimated costs,
          and potential savings in the database.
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

      {/* Email Report Section */}

      <div className="border-t border-slate-700 pt-6">

        <h3 className="flex items-center gap-2 text-xl font-semibold text-white">
          <Mail className="h-5 w-5 text-emerald-400" />
          Email Your Optimization Report
        </h3>

        <p className="mt-2 text-sm text-slate-400">
          Receive your cost analysis, model comparison,
          and estimated savings directly in your inbox.
        </p>

        {!reportId ? (
          <div className="mt-4 rounded-xl border border-slate-700 bg-slate-800 p-4 text-sm text-slate-400">
            Please save your optimization report first
            to enable email delivery.
          </div>
        ) : process.env.NODE_ENV !== "development" ? (
          <div className="mt-4 rounded-xl border border-slate-700 bg-slate-800 p-4 text-sm text-slate-400">
            Email delivery is currently available
            in local demo mode only.
          </div>
        ) : (
          <>
            <label className="mt-5 block text-sm font-medium text-slate-300">
              Email Address

              <input
                type="email"
                value={email}
                maxLength={254}
                disabled={sending}
                placeholder="Enter your email address"
                onChange={(e) => {
                  setEmail(e.target.value);
                  setEmailError("");
                  setEmailSuccess("");
                }}
                className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-950 p-3 text-white outline-none placeholder:text-slate-500 focus:border-emerald-400"
              />
            </label>

            <button
              type="button"
              onClick={sendReport}
              disabled={
                sending ||
                !email.trim() ||
                Boolean(emailSuccess)
              }
              className="mt-4 flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-6 py-3 font-semibold text-slate-950 transition hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {sending ? (
                <>
                  <Loader2 className="h-5 w-5 animate-spin" />
                  Sending Report...
                </>
              ) : emailSuccess ? (
                <>
                  <CheckCircle2 className="h-5 w-5" />
                  Email Submitted
                </>
              ) : (
                <>
                  <Send className="h-5 w-5" />
                  Send Report
                </>
              )}
            </button>

            {emailSuccess && (
              <div
                role="status"
                className="mt-4 flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-sm text-emerald-400"
              >
                <CheckCircle2 className="h-5 w-5 shrink-0" />
                {emailSuccess}
              </div>
            )}

            {emailError && (
              <div
                role="alert"
                className="mt-4 flex items-center gap-2 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-400"
              >
                <AlertCircle className="h-5 w-5 shrink-0" />
                {emailError}
              </div>
            )}

            <p className="mt-4 text-xs text-slate-500">
              Demo mode supports the registered test
              email address only. Powered by Resend.
            </p>
          </>
        )}
      </div>

    </section>
  );
}

