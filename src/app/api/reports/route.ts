import { checkRateLimit } from "../../../lib/rate-limit";

import { NextResponse } from "next/server";
import { z } from "zod";
import { getSupabaseServer } from "../../../lib/supabase";
import { AI_MODELS } from "../../../lib/models";
import { optimizeWorkload } from "../../../lib/cost-engine";
import type { Workload } from "../../../types/workload";

const reportSchema = z.object({
  name: z.string().trim().min(1).max(150),
  currentModelId: z.string().min(1),
  alternativeModelId: z.string().min(1),
  requestsPerMonth: z.number().int().min(0).max(1000000000),
  inputTokens: z.number().int().min(0).max(10000000),
  outputTokens: z.number().int().min(0).max(10000000),

  taskType: z.enum([
    "chat",
    "classification",
    "summarization",
    "code",
    "rag",
    "agentic",
  ]),

  quality: z.enum([
    "frontier",
    "balanced",
    "cheapest",
  ]),

  repeatedPrefixPercent: z.number().min(0).max(100),
  batchablePercent: z.number().min(0).max(100),
});

export async function POST(request: Request) {
  const rate = checkRateLimit("reports", 10, 60000);
  if (!rate.allowed) {
    return NextResponse.json({ error: "Too many requests. Please try again later." }, { status: 429, headers: { "Retry-After": String(rate.retryAfter) } });
  }

  try {
    const body = await request.json().catch(() => null);
    const validated = reportSchema.safeParse(body);

    if (!validated.success) {
      return NextResponse.json(
        { error: "Invalid workload report data." },
        { status: 400 }
      );
    }

    const data = validated.data;

    const currentModel = AI_MODELS.find(
      (model) => model.id === data.currentModelId
    );

    const alternativeModel = AI_MODELS.find(
      (model) => model.id === data.alternativeModelId
    );

    if (!currentModel || !alternativeModel) {
      return NextResponse.json(
        { error: "Invalid AI model selected." },
        { status: 400 }
      );
    }

    const workload: Workload = {
      id: crypto.randomUUID(),
      name: data.name,
      provider: currentModel.provider,
      modelId: currentModel.id,
      requestsPerMonth: data.requestsPerMonth,
      inputTokens: data.inputTokens,
      outputTokens: data.outputTokens,
      taskType: data.taskType,
      quality: data.quality,
      repeatedPrefixPercent: data.repeatedPrefixPercent,
      batchablePercent: data.batchablePercent,
    };

    const result = optimizeWorkload(
      workload,
      currentModel,
      alternativeModel
    );

    const supabase = getSupabaseServer();

    const { data: savedReport, error } = await supabase
      .from("workload_reports")
      .insert({
        workload_name: workload.name,
        current_model: currentModel.name,
        recommended_model: alternativeModel.name,
        monthly_requests: workload.requestsPerMonth,
        input_tokens: workload.inputTokens,
        output_tokens: workload.outputTokens,
        task_type: workload.taskType,
        quality_requirement: workload.quality,
        cache_percent: workload.repeatedPrefixPercent,
        batch_percent: workload.batchablePercent,
        current_monthly_cost: result.currentMonthlyCost,
        optimized_monthly_cost: result.optimizedMonthlyCost,
        monthly_savings: result.monthlySavings,
        annual_savings: result.annualSavings,
        savings_percent: result.savingsPercent,
        strategy: result.strategy,
      })
      .select("id, created_at")
      .single();

    if (error) {
      console.error("Report storage failed:", error.code);

      return NextResponse.json(
        { error: "Unable to save the report." },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: "Report saved successfully.",
        report: savedReport,
        result,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error(
      "Report API error:",
      error instanceof Error ? error.name : "Unknown error"
    );

    return NextResponse.json(
      { error: "Unable to process the report." },
      { status: 500 }
    );
  }
}
