# Developer Log — TokenWise AI

## Developer

Vappangi Roshitha

## Project

TokenWise AI — LLM Cost Optimization Platform

## Development Date

December 26, 2026

## Development Activities

### Phase 1: Project Initialization

- Initialized the Next.js application.
- Configured TypeScript and Tailwind CSS.
- Installed required project dependencies.
- Created the initial landing page.

### Phase 2: Cost Optimization Engine

- Created the model pricing catalog.
- Implemented monthly and annual cost calculations.
- Added model comparisons and savings estimates.
- Implemented caching and batch optimization.
- Added recommendation and routing simulations.

### Phase 3: AI Integration

- Configured the Google Gemini API.
- Implemented natural-language workload extraction.
- Added request validation and error handling.
- Connected AI extraction to the workload calculator.

### Phase 4: Database and Email Integration

- Configured Supabase PostgreSQL.
- Enabled Row Level Security.
- Implemented report storage.
- Integrated Resend email delivery in local demo mode.

### Phase 5: Testing and Deployment

- Implemented nine automated cost engine tests.
- Passed TypeScript and ESLint checks.
- Published the GitHub repository.
- Deployed the application on Vercel.
- Verified production AI extraction and report storage.

### Phase 6: Documentation and Quality Checks

- Prepared technical and business documentation.
- Configured GitHub Actions CI.
- Corrected missing Next.js generated types in CI.
- Verified successful CI execution.
- Conducted a production Lighthouse audit.

## Technical Challenges

| Problem | Resolution |
|---|---|
| npm dependency conflicts | Adjusted dependencies and installation configuration |
| Gemini model unavailable | Selected an accessible Gemini model |
| Supabase unauthorized request | Corrected server-side credentials |
| Supabase permission denied | Granted required server-side table permissions |
| CI LayoutProps error | Generated Next.js types before type checking |

## Verification Results

- Automated tests: 9/9 passed.
- TypeScript: Passed.
- ESLint: Passed.
- GitHub Actions: Passed.
- Lighthouse Performance: 99.
- Lighthouse Accessibility: 96.
- Lighthouse Best Practices: 100.
- Lighthouse SEO: 100.

## Remaining Limitations

- Model recommendations require benchmark validation.
- Customer research is pending.
- Distributed rate limiting and a hard daily API spending cap
  remain future improvements.
- Production email delivery is not enabled.
- Additional assignment requirements need verification.

## Timeline Disclosure

The recorded implementation and Git commits were concentrated
on December 26, 2026. The phases above represent development
activities, not six separate development days.

## Project Links

GitHub:
https://github.com/Roshitha-16/tokenwise-ai

Live Application:
https://tokenwise-ai-mu.vercel.app/