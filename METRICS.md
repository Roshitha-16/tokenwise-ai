# Metrics and Measurement Plan

## North star

The north-star metric is weekly qualified optimization reports. A qualified report is a successfully calculated and saved report with valid workload inputs, a confirmed baseline, and estimated monthly savings of at least $500. Count each unique report identifier once; approximately equivalent repeated submissions should be deduplicated for acquisition analysis. This is a proxy for meaningful cost-reduction opportunities rather than realized customer savings. The $500 cutoff is a proposed initial operating threshold, not a validated commercial rule.

## Three input metrics

1. **Workload-to-calculation completion rate:** unique sessions that successfully calculate / unique sessions that start entering workload details. Initial target: 60% or more.
2. **Report save rate:** unique calculated sessions that successfully save / unique sessions with a successful calculation. Initial target: 40% or more.
3. **Qualified-report-to-booked-call rate:** unique qualified report owners who book a call / eligible unique qualified report owners. Initial target: 10% or more.

These targets are hypotheses. Report-to-call functionality and conversion analytics are not yet implemented in the live demo.

## Instrumentation

Plan to record privacy-conscious events such as workload_started, extraction_succeeded, extraction_failed, calculation_completed, report_saved, qualification_viewed, and call_booked. Each event should include an anonymous session identifier, timestamp, deployment version and relevant non-sensitive attributes. Server-side saving should be the authoritative source for successful saved reports. A scheduling integration should confirm calls rather than counting CTA clicks as bookings.

Use Supabase report records to audit saved counts and estimated savings. Track extraction errors, rate-limit rejections, p50/p95 latency and daily AI API spend separately as reliability guardrails. Do not store raw prompts or email addresses in analytics, and obtain appropriate consent for any contact capture.

## Threshold and decision rule

Review the funnel after seven days or at least 50 unique workload-start sessions, whichever is later. If fewer than 60% complete a calculation, prioritize usability and input clarity. If at least 50% of 10 or more qualified reports fail to expose a relevant next step, check the qualification and conversion experience before promoting the tool further. If fewer than 10% book calls after at least 50 qualified reports, interview users and test the call proposition. Investigate any provider errors or unexpected AI spend immediately. Daily spending protection must be separately implemented and validated before a public acquisition campaign.

## Current evidence

The demo has successful manual/AI calculation and report-storage tests. No real acquisition conversion or customer contract data has been provided. All numerical targets above are prospective; actual analytics should replace assumptions after instrumentation is deployed.
