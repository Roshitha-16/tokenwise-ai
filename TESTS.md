# TokenWise AI — Testing Documentation

## 1. Testing Objectives

Verify cost calculation accuracy, AI workload extraction,
database storage, and production deployment functionality.

## 2. Functional Test Cases

| Test Case | Expected Result | Status |
|---|---|---|
| Manual workload input | Accept valid workload details | Passed |
| Cost calculation | Display estimated monthly costs | Passed |
| Model comparison | Display alternative model costs | Passed |
| Savings calculation | Display monthly and annual savings | Passed |
| Prompt caching | Estimate supported caching discounts | Passed |
| Batch processing | Estimate supported batch discounts | Passed |
| AI workload extraction | Extract structured workload details | Passed |
| Intelligent recommendations | Display cost-ranked alternatives | Passed |
| Smart routing | Display simulated routing savings | Passed |
| Committed capacity | Display hypothetical discount estimates | Passed |
| Save report | Store report in Supabase | Passed |
| Production deployment | Application loads on Vercel | Passed |
| API rate limiting | Return HTTP 429 above configured limit | Configured; verification pending |
| Production email delivery | Deliver report to recipient | Not enabled |

## 3. Cost Calculation Example

Current model: Claude Opus 5.6
Alternative model: Claude Sonnet 5.6

Monthly requests: 100,000
Input tokens per request: 1,000
Output tokens per request: 500

Expected and observed results:

- Current monthly cost: $1,400
- Alternative monthly cost: $700
- Monthly savings: $700
- Annual savings: $8,400
- Percentage savings: 50%

Result: Passed.

These calculations use the configured pricing catalog.

## 4. AI Integration Testing

Gemini successfully extracted workload details from
a natural-language customer support description.

Verified fields:

- Workload name
- Current AI model
- Monthly requests
- Input and output tokens
- Repeated prompt percentage
- Batchable request percentage

Result: Passed.

## 5. Database Testing

Reports were successfully saved in Supabase.

Production test report ID:

de0ccdcb-0620-4044-8240-a92398b12199

The saved record was confirmed in the workload_reports table.

Result: Passed.

## 6. Security Configuration

- API credentials stored in environment variables.
- Server-side database access.
- Row-level security enabled.
- Vercel firewall rate limit configured.
- Maximum 10 API requests per 60 seconds per IP address.

Rate-limit enforcement and comprehensive security testing
require additional verification.

## 7. Production Testing

Live application:
https://tokenwise-ai-mu.vercel.app/

Verified:

- Website accessibility
- AI workload extraction
- Cost calculation
- Optimization report generation
- Database persistence

## 8. Automated Testing

Automated test coverage and continuous integration
results should be verified separately.

## 9. Known Limitations

- Production email delivery is disabled.
- Model recommendations are rule-based.
- Pricing estimates depend on the configured catalog.
- Routing and committed-capacity features are simulations.
- Comprehensive load testing remains pending.

## 10. Conclusion

Core application functionality has been successfully
demonstrated in production. Further automated testing,
security verification, and email integration are needed
before commercial use.
