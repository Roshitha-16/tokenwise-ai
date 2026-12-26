# TokenWise AI — Project Retrospective

## Project Overview

TokenWise AI helps businesses estimate LLM API costs,
compare AI models, and identify potential cost savings.

## What Went Well

- Successfully developed a working full-stack application.
- Integrated Gemini for natural-language workload extraction.
- Implemented cost calculations and optimization strategies.
- Connected Supabase for persistent report storage.
- Successfully deployed the application on Vercel.
- Configured API rate limiting.
- Verified workload extraction and report storage in production.

## Challenges and Solutions

### Gemini API Compatibility

The initially configured Gemini model was unavailable.

Solution:
Updated the model configuration and verified successful
workload extraction.

### Database Authentication

Supabase initially returned authentication and permission errors.

Solution:
Corrected server-side credentials and database permissions.

### Production Configuration

Local environment variables were not automatically available
in the deployed application.

Solution:
Configured environment variables in Vercel and redeployed.

## What I Learned

- Full-stack development using Next.js and TypeScript.
- Secure management of API credentials.
- AI integration and structured response validation.
- Database integration and access control.
- Production deployment and debugging.
- LLM pricing and cost optimization strategies.

## What I Would Do Differently

- Prioritize core assignment requirements before optional features.
- Establish automated testing and CI earlier.
- Validate pricing information more frequently.
- Collect customer feedback earlier in development.
- Allocate more time for production testing.

## Current Limitations

- Production email delivery is not enabled.
- Model recommendations are heuristic.
- Cost savings are estimates, not guaranteed outcomes.
- Smart routing is a simulation.
- Committed-capacity discounts are hypothetical.
- IP-based rate limiting does not enforce a global spending cap.

## Future Improvements

- Multiple workload management.
- Shareable optimization reports.
- Production email delivery.
- Lead capture and consultation booking.
- Dynamic pricing updates.
- Global API usage and spending controls.
- Customer validation and usability testing.

## Conclusion

TokenWise AI demonstrates a functional approach to AI cost
optimization through workload analysis, model comparison,
intelligent recommendations, and persistent report storage.

The current implementation provides a working foundation,
with additional product validation and features required
before commercial adoption.
