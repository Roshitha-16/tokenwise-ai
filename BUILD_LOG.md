# TokenWise AI — Build Log

## Development Record

Developer: Vappangi Roshitha

Project: TokenWise AI — LLM Cost Optimizer

Assignment: Credex Web Development Internship, Round 1

## 26 December 2026

### Phase 1 — Project Setup

- Initialized the Next.js project.
- Configured TypeScript and Tailwind CSS.
- Installed required dependencies.
- Created the landing page and project structure.
- Initialized Git version control.

### Phase 2 — Cost Calculation Engine

- Created workload and AI model types.
- Implemented monthly API cost calculations.
- Implemented monthly and annual savings calculations.
- Created a model pricing catalog with provider references.
- Added model comparison and cost visualization.

### Phase 3 — Advanced Optimization

- Implemented prompt caching estimates.
- Implemented batch processing estimates.
- Added workload quality requirements.
- Developed rule-based model recommendations.
- Added smart routing simulation.
- Added hypothetical committed-capacity estimates.

### Phase 4 — AI Integration

- Integrated Google Gemini for natural-language workload extraction.
- Added structured JSON responses and Zod validation.
- Connected extracted workload values to the calculator.
- Added assumption messages and manual input fallback.

Challenge:
The initially configured Gemini model returned a model availability error.

Resolution:
Updated the configured model to an available Gemini model and successfully tested workload extraction.

### Phase 5 — Database Integration

- Created the Supabase PostgreSQL database.
- Created the workload_reports table.
- Configured server-side database access.
- Enabled Row Level Security.
- Implemented report validation and storage.
- Added a report-saving interface.

Challenge:
Initial database requests returned authentication and permission errors.

Resolution:
Corrected the server credentials and configured the required database permissions.

### Phase 6 — Production Deployment

- Published the source code to GitHub.
- Deployed the application using Vercel.
- Configured production environment variables.
- Configured API rate limiting.
- Successfully redeployed the application.

Live URL:
https://tokenwise-ai-mu.vercel.app/

Repository:
https://github.com/Roshitha-16/tokenwise-ai

### Phase 7 — Production Testing

Verified the following through the deployed application:

- Landing page accessibility.
- Gemini workload extraction.
- Manual workload calculation.
- Model cost comparison.
- Optimization recommendations.
- Successful report storage.

Production test result:

- Current monthly cost: $1,400
- Alternative monthly cost: $700
- Estimated monthly savings: $700
- Estimated annual savings: $8,400
- Estimated cost reduction: 50%

The saved production report was confirmed in Supabase.

### Phase 8 — Documentation

- Updated README with deployment information.
- Created system architecture documentation.
- Started assignment-specific documentation.

## AI Assistance

ChatGPT was used for:

- Development planning.
- Code generation and explanation.
- Debugging assistance.
- API integration guidance.
- Documentation drafting.

Gemini was integrated as an application feature for workload extraction.

## Remaining Work

- Multiple workload support.
- Public report sharing.
- Dynamic Open Graph previews.
- Production email delivery.
- Lead capture and booking.
- Global daily AI spending protection.
- Additional testing and CI configuration.
- Entrepreneurial documentation.
- Real customer conversations.
- Demo recording and final submission.

## Development Transparency

The available Git history records the development commits on
26 December 2026.

This log groups the recorded work into development phases
rather than inventing separate development dates.

Incomplete features are identified explicitly.
No customer interviews or unverified test results are fabricated.
