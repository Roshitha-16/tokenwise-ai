CREATE TABLE IF NOT EXISTS public.workload_reports (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    workload_name TEXT NOT NULL,
    current_model TEXT NOT NULL,
    recommended_model TEXT NOT NULL,
    monthly_requests BIGINT NOT NULL,
    input_tokens INTEGER NOT NULL,
    output_tokens INTEGER NOT NULL,
    task_type TEXT NOT NULL,
    quality_requirement TEXT NOT NULL,
    cache_percent NUMERIC DEFAULT 0,
    batch_percent NUMERIC DEFAULT 0,
    current_monthly_cost NUMERIC NOT NULL,
    optimized_monthly_cost NUMERIC NOT NULL,
    monthly_savings NUMERIC NOT NULL,
    annual_savings NUMERIC NOT NULL,
    savings_percent NUMERIC NOT NULL,
    strategy TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.workload_reports
ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON public.workload_reports
FROM anon, authenticated;

GRANT USAGE ON SCHEMA public TO service_role;

GRANT SELECT, INSERT ON TABLE public.workload_reports
TO service_role;

CREATE INDEX IF NOT EXISTS workload_reports_created_at_idx
ON public.workload_reports (created_at DESC);