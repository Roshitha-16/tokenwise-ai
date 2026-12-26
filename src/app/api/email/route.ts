import { checkRateLimit } from "../../../lib/rate-limit";

import { NextResponse } from "next/server";
import { Resend } from "resend";
import { z } from "zod";
import { getSupabaseServer } from "../../../lib/supabase";

const emailSchema = z.object({
  email: z.string().trim().email().max(254),
  reportId: z.string().uuid(),
});

export async function POST(request: Request) {
  const rate = checkRateLimit("email", 3, 60000);
  if (!rate.allowed) {
    return NextResponse.json({ error: "Too many requests. Please try again later." }, { status: 429, headers: { "Retry-After": String(rate.retryAfter) } });
  }

  try {
    // Keep email sending restricted to local development.
    if (process.env.NODE_ENV !== "development") {
      return NextResponse.json(
        { error: "Email sending is currently in demo mode." },
        { status: 403 }
      );
    }

    const body = await request.json().catch(() => null);
    const validated = emailSchema.safeParse(body);

    if (!validated.success) {
      return NextResponse.json(
        { error: "Invalid email address or report ID." },
        { status: 400 }
      );
    }

    const { email, reportId } = validated.data;

    const apiKey = process.env.RESEND_API_KEY;
    const sender = process.env.RESEND_FROM_EMAIL;
    const allowedEmail = process.env.RESEND_TEST_EMAIL;

    if (!apiKey || !sender || !allowedEmail) {
      return NextResponse.json(
        { error: "Email service is not configured." },
        { status: 503 }
      );
    }

    if (email.toLowerCase() !== allowedEmail.toLowerCase()) {
      return NextResponse.json(
        { error: "Demo mode supports only the registered test email." },
        { status: 403 }
      );
    }

    const supabase = getSupabaseServer();

    const { data: report, error: databaseError } =
      await supabase
        .from("workload_reports")
        .select("*")
        .eq("id", reportId)
        .single();

    if (databaseError || !report) {
      return NextResponse.json(
        { error: "Report not found." },
        { status: 404 }
      );
    }

    const money = (value: number) =>
      Number(value).toLocaleString("en-US", {
        style: "currency",
        currency: "USD",
      });

    const emailContent = `
TOKENWISE AI
AI Cost Optimization Report

Workload: ${report.workload_name}

MODEL COMPARISON

Current Model: ${report.current_model}
Alternative Model: ${report.recommended_model}

WORKLOAD DETAILS

Monthly Requests: ${report.monthly_requests}
Input Tokens: ${report.input_tokens}
Output Tokens: ${report.output_tokens}

COST ANALYSIS

Current Monthly Cost: ${money(report.current_monthly_cost)}
Optimized Monthly Cost: ${money(report.optimized_monthly_cost)}
Monthly Savings: ${money(report.monthly_savings)}
Annual Savings: ${money(report.annual_savings)}
Savings Percentage: ${Number(report.savings_percent).toFixed(2)}%

Optimization Strategy: ${report.strategy}

Report ID: ${report.id}

All costs are estimates in USD.
Actual savings may vary depending on provider pricing,
usage patterns and model suitability.

TokenWise AI
Smarter AI decisions. Better cost efficiency.
`;

    const resend = new Resend(apiKey);

    const { data, error } = await resend.emails.send({
      from: sender,
      to: email,
      subject: "TokenWise AI - Your Optimization Report",
      text: emailContent,
    });

    if (error || !data) {
      console.error("Email sending failed:", error?.name);

      return NextResponse.json(
        { error: "Unable to send the report email." },
        { status: 502 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Report email submitted successfully.",
      emailId: data.id,
    });

  } catch (error) {
    console.error(
      "Email API error:",
      error instanceof Error ? error.name : "Unknown error"
    );

    return NextResponse.json(
      { error: "Unable to process the email request." },
      { status: 500 }
    );
  }
}
