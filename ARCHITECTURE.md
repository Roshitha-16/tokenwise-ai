# TokenWise AI — System Architecture

## 1. Overview

TokenWise AI is a web-based LLM cost optimization platform that helps businesses estimate AI API expenses, compare models, and identify potential cost-saving strategies.

Live application: https://tokenwise-ai-mu.vercel.app/

## 2. Technology Stack

| Layer | Technology |
|---|---|
| Frontend | Next.js, React, TypeScript |
| Styling | Tailwind CSS |
| Backend | Next.js API Routes |
| AI Integration | Google Gemini |
| Validation | Zod |
| Database | Supabase PostgreSQL |
| Email Integration | Resend (local demo) |
| Deployment | Vercel |
| Version Control | Git and GitHub |
| Security | Vercel Firewall and Supabase RLS |

## 3. Architecture Diagram

```mermaid
flowchart TD
    A[User Browser] --> B[Next.js Frontend]
    B --> C[Manual Workload Input]
    B --> D[AI Workload Input]
    D --> E[Extraction API]
    E --> F[Google Gemini]
    F --> E
    E --> G[Schema Validation]
    G --> H[Workload Calculator]
    C --> H
    H --> I[Cost Engine]
    J[Model Pricing Catalog] --> I
    I --> K[Recommendation Engine]
    K --> L[Optimization Report]
    L --> M[Report Storage API]
    M --> N[Supabase PostgreSQL]
    L --> O[Email Integration - Local Demo]
```

## 4. Core Components

### Frontend

The frontend provides natural-language workload intake, manual input, model selection, cost comparison, optimization recommendations and report storage.

### AI Extraction

The extraction API uses Gemini to convert natural-language descriptions into structured workload data.

Zod validates the extracted information. Users review assumptions and confirm workload values before calculating costs.

Manual input remains available when AI extraction fails.

### Cost Engine

The cost engine calculates monthly expenses using:

Monthly Cost = Monthly Requests ×
((Input Tokens × Input Price) +
(Output Tokens × Output Price)) / 1,000,000

The engine also estimates:

- Model switching savings
- Prompt caching savings
- Batch processing savings
- Monthly and annual savings
- Percentage cost reduction

Pricing is expressed in USD per million tokens.

The optimizer selects the larger supported caching or batch discount rather than assuming both discounts can be combined.

### Recommendation Engine

The recommendation engine filters models according to workload type and configured quality requirements.

Eligible models are ranked by estimated optimized cost.

The system also provides smart routing simulations and hypothetical committed-capacity discounts.

Model suitability is heuristic and does not guarantee equivalent output quality.

### Database

Supabase PostgreSQL stores optimization reports in the workload_reports table.

Stored information includes:

- Unique report ID
- Workload name
- Current and alternative models
- Monthly request volume
- Input and output tokens
- Optimization parameters
- Current and optimized costs
- Monthly and annual savings
- Optimization strategy
- Creation timestamp

Report calculations are performed on the server before database insertion.

## 5. API Design

| Method | Endpoint | Purpose |
|---|---|---|
| POST | /api/extract | Extract structured workload data |
| POST | /api/reports | Validate and save optimization reports |

## 6. Security

- API credentials are stored in environment variables.
- Secret keys are not exposed to frontend components.
- Incoming workload data is validated.
- Supabase Row Level Security is enabled.
- Database access is restricted to authorized server operations.
- Vercel Firewall limits API requests to 10 requests per 60 seconds per IP address.
- Excessive requests receive HTTP 429 responses.

Per-IP rate limiting reduces abuse but does not guarantee a global daily spending cap.

## 7. Architectural Decisions

### Next.js

A unified frontend and backend framework reduces deployment complexity and supports server-side API routes.

### Supabase

Managed PostgreSQL provides persistent report storage without maintaining a separate database server.

### Gemini

Natural-language extraction reduces manual data entry and improves workload intake.

### Deterministic Cost Calculations

Financial calculations use TypeScript rather than AI-generated arithmetic to improve consistency and reproducibility.

### Static Pricing Catalog

A configured model catalog provides predictable calculations and transparent pricing references.

Provider pricing must be reviewed periodically.

## 8. Deployment

The application is deployed on Vercel and connected to the GitHub main branch.

Production environment variables configure Gemini and Supabase integrations.

Production testing has confirmed successful AI extraction, cost calculation and database report storage.

## 9. Current Limitations

- Multiple workload support requires further implementation.
- Production email delivery is not enabled.
- Model recommendations use heuristic quality tiers.
- Pricing estimates may differ from actual provider invoices.
- Smart routing is simulated rather than executed against live models.
- Committed-capacity discounts are illustrative.
- Public report sharing and dynamic social previews require completion or verification.
- Global daily AI spending protection requires verification.

## 10. Future Improvements

- Multi-workload portfolio analysis
- Public shareable optimization reports
- Automated pricing updates
- Production transactional email
- Lead capture and consultation booking
- Global API usage and spending limits
- Model quality benchmarking
- Usage analytics and historical cost tracking
