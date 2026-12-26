
# TokenWise AI

### Smarter AI. Lower Costs.

TokenWise AI is an AI-powered LLM cost optimization platform that helps businesses analyze API spending, compare AI models, and identify potential cost-saving opportunities.

Developed as part of the Credex Web Development Internship assignment.

## Features

- AI-powered workload extraction using Google Gemini.
- Manual workload cost calculator.
- Pricing catalog covering 12 AI models.
- Monthly and annual savings estimation.
- Model comparison and intelligent recommendations.
- Prompt caching optimization.
- Batch processing optimization.
- Smart routing simulation.
- Committed capacity estimation.
- Visual cost comparison and savings breakdown.
- Report storage using Supabase.
- Email report delivery using Resend in local demo mode.
- Input validation and basic API rate limiting.
- Automated cost engine testing.

## Technology Stack

| Technology | Purpose |
|---|---|
| Next.js | Full-stack application |
| React | Frontend interface |
| TypeScript | Type-safe development |
| Tailwind CSS | Responsive styling |
| Google Gemini | AI workload extraction |
| Supabase | PostgreSQL database |
| Resend | Email delivery |
| Zod | Request validation |
| Lucide React | Interface icons |
| Vitest | Automated testing |

## Application Architecture

```text
User
  |
  v
Next.js Frontend
  |
  +-- AI Workload Extraction
  |       |
  |       v
  |   Gemini API
  |
  +-- Cost Optimization Engine
  |       |
  |       +-- Model Pricing Catalog
  |       +-- Recommendation Engine
  |       +-- Savings Calculator
  |
  +-- Report Storage API
  |       |
  |       v
  |   Supabase Database
  |
  +-- Email Report API
          |
          v
      Resend
```

## How It Works

1. Describe an AI workload using natural language or enter the details manually.
2. Review the extracted workload information.
3. Select the current and alternative AI models.
4. Configure token usage, monthly requests, caching and batch processing.
5. Calculate estimated costs and savings.
6. Explore alternative models and optimization strategies.
7. Save the optimization report.
8. Send the saved report through email in local demo mode.

## Example Cost Analysis

Example workload:

- Monthly requests: 100,000
- Input tokens per request: 1,000
- Output tokens per request: 500
- Repeated prompt prefix: 40%
- Batchable requests: 60%

Using the configured sample pricing:

| Metric | Estimated Result |
|---|---:|
| Current monthly cost | $1,400.00 |
| Optimized monthly cost | $24.50 |
| Monthly savings | $1,375.50 |
| Annual savings | $16,506.00 |
| Cost reduction | 98.25% |

These results are illustrative estimates and do not guarantee equivalent model performance or actual savings.

## Cost Calculation

Monthly cost is calculated using:

```text
Monthly Input Cost =
(Requests x Input Tokens x Input Price) / 1,000,000

Monthly Output Cost =
(Requests x Output Tokens x Output Price) / 1,000,000

Monthly Cost =
Monthly Input Cost + Monthly Output Cost

Monthly Savings =
Current Cost - Optimized Cost

Annual Savings =
Monthly Savings x 12
```

The optimization engine compares supported caching and batch discounts without double-counting them.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/extract | Extract workload details using Gemini |
| POST | /api/reports | Calculate and save optimization reports |
| POST | /api/email | Email a saved report in local demo mode |

## Project Structure

```text
tokenwise-ai/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── extract/
│   │   │   ├── reports/
│   │   │   └── email/
│   │   ├── page.tsx
│   │   ├── layout.tsx
│   │   └── globals.css
│   ├── components/
│   │   ├── AIWorkloadInput.tsx
│   │   ├── WorkloadCalculator.tsx
│   │   ├── RecommendationPanel.tsx
│   │   └── SaveReportButton.tsx
│   ├── lib/
│   │   ├── models.ts
│   │   ├── cost-engine.ts
│   │   ├── recommendation-engine.ts
│   │   ├── supabase.ts
│   │   └── rate-limit.ts
│   └── types/
│       └── workload.ts
├── tests/
│   └── cost-engine.test.ts
├── package.json
└── README.md
```

## Local Installation

Install Node.js and npm.

Clone the repository and navigate to the project directory.

Install dependencies:

```bash
npm ci --legacy-peer-deps
```

Create a `.env.local` file in the project root.

## Environment Variables

```env
GEMINI_API_KEY=your_gemini_api_key
GEMINI_MODEL=gemini-3.5-flash-lite

SUPABASE_URL=your_supabase_project_url
SUPABASE_SECRET_KEY=your_server_side_key

RESEND_API_KEY=your_resend_api_key
RESEND_FROM_EMAIL="TokenWise AI <onboarding@resend.dev>"
RESEND_TEST_EMAIL=your_registered_email
```

Configure a Supabase PostgreSQL database with the
`workload_reports` table and appropriate server-side permissions.

Never commit real API keys or environment secrets.

Start the development server:

```bash
npm run dev
```

Open http://localhost:3000.

## Automated Testing

Run the test suite:

```bash
npm test
```

Current test results:

- Test files: 1 passed
- Total tests: 9
- Passed: 9
- Failed: 0

Tests cover monthly costs, optimized costs, annual savings,
percentage calculations, optimization strategy selection,
zero requests and invalid negative inputs.

## Production Build

```bash
npm run build
npm start
```

The production build has been successfully compiled and started locally.

## Security

- API credentials are stored in server-side environment variables.
- Environment secrets are excluded from Git.
- API request validation is implemented using Zod.
- Basic in-memory rate limiting is implemented.
- Supabase Row Level Security is enabled.
- Email sending is restricted to local development and the registered test recipient.

## Limitations

- Pricing is based on a configured catalog and may change.
- Provider-specific pricing tiers and context limits require further enforcement.
- Model recommendations are rule-based rather than benchmark-validated.
- Caching estimates exclude cache creation and storage charges.
- Smart routing is a simulation, not live request routing.
- Committed capacity discounts are hypothetical.
- Rate limiting is per server instance, not distributed.
- Public email delivery requires a verified sender domain and additional security controls.
- Production browser testing is still in progress.

## Future Enhancements

- Live pricing synchronization.
- Provider-specific pricing tier validation.
- User authentication and private report history.
- Downloadable PDF reports.
- Distributed API rate limiting.
- Production email delivery.
- Model performance benchmarking.
- Advanced usage analytics.

## Developer

**Vappangi Roshitha**

B.Tech - Computer Science and Information Technology

MVGR College of Engineering

GitHub: https://github.com/Roshitha-16

---

TokenWise AI — Smarter AI decisions. Better cost efficiency.
## Live Deployment

Live Application:
https://tokenwise-ai-mu.vercel.app/

GitHub Repository:
https://github.com/Roshitha-16/tokenwise-ai

## Production Testing

- Vercel production deployment: Passed
- Gemini AI workload extraction: Passed
- Workload calculator: Passed
- Model recommendations: Passed
- Smart routing simulation: Passed
- Supabase report storage: Passed
- Automated unit tests: 9/9 passed

## Production Security

- Server-side environment variables
- Supabase Row Level Security
- Zod input validation
- Application-level rate limiting
- Vercel Firewall rate limiting:
  10 API requests per 60 seconds per IP address

Email delivery is restricted to local demo mode.
Cost estimates and model recommendations are illustrative.
## Lighthouse Audit

Production website audit conducted on December 26, 2026.

| Category | Score |
|---|---:|
| Performance | 99/100 |
| Accessibility | 96/100 |
| Best Practices | 100/100 |
| SEO | 100/100 |
| Agentic Browsing | 2/2 |

All four primary Lighthouse categories scored above 90.

Results represent a single Lighthouse audit and may vary
depending on device, network and browser conditions.