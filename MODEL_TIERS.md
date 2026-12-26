# TokenWise AI — Model Quality Tiers

## 1. Purpose

The recommendation engine classifies AI models into
quality tiers to balance estimated cost and workload
requirements.

Model recommendations are deterministic and do not
require an additional LLM call.

## 2. Quality Tier Definitions

| Tier | Description |
|---|---|
| Frontier | Candidate for complex reasoning and demanding workloads |
| Mid | Candidate for general-purpose workloads balancing cost and quality |
| Small | Candidate for simpler, repetitive and cost-sensitive workloads |

These classifications are engineering heuristics,
not independently validated benchmark rankings.

## 3. Configured Model Tiers

| Provider | Model | Tier |
|---|---|---|
| OpenAI | GPT-4.1 Mini | Mid |
| Anthropic | Claude Opus 5.6 | Frontier |
| Anthropic | Claude Sonnet 5.6 | Mid |
| Anthropic | Claude Haiku 5.5 | Small |
| Google | Gemini Carbon | Frontier |
| Mistral | Mistral Large 4 | Frontier |
| Mistral | Mistral Small 4 | Small |
| Mistral | Ministral 3 8B | Small |
| DeepSeek | DeepSeek Flash | Mid |
| DeepSeek | DeepSeek V4 Pro | Frontier |
| Hosted Open Models | GLM 5.4 | Frontier |
| Hosted Open Models | GLM 5.3 Flash | Small |

## 4. Task-Based Eligibility

The recommendation engine evaluates model suitability
according to the selected task and quality requirement.

| Task Type | Balanced Quality Candidates |
|---|---|
| Chat and customer support | Frontier, Mid |
| Classification and extraction | Frontier, Mid, Small |
| Summarization | Frontier, Mid, Small |
| Code generation | Frontier, Mid |
| RAG and question answering | Frontier, Mid |
| Agentic and multi-step tasks | Frontier |

## 5. User Quality Requirements

### Frontier Quality

Only models classified as frontier are considered
by the automatic recommendation engine.

### Balanced Quality and Cost

Models are filtered according to task complexity.

Simpler tasks can include smaller models, while
complex agentic workloads require frontier candidates.

### Lowest Possible Cost

All configured model tiers are considered.

Users must validate output quality before migrating
production workloads.

## 6. Provider Documentation References

### OpenAI

https://platform.openai.com/docs/models

### Anthropic

https://docs.anthropic.com/en/docs/about-claude/models/overview

### Google Gemini

https://ai.google.dev/gemini-api/docs/models

### Mistral AI

https://docs.mistral.ai/

### DeepSeek

https://api-docs.deepseek.com/

### Hosted Open-Weight Models

https://docs.mistral.ai/

These links are starting points for model verification.
Individual model placements have not yet been
independently validated against task-specific benchmarks.

## 7. Benchmark Evaluation Plan

Potential public evaluation sources include:

- MMLU: general knowledge and reasoning.
- HumanEval: code generation.
- SWE-bench: software engineering tasks.
- GPQA: advanced reasoning.
- Chatbot Arena: comparative conversational preferences.

References:

https://github.com/hendrycks/test

https://github.com/openai/human-eval

https://www.swebench.com/

https://github.com/idavidrein/gpqa

https://lmarena.ai/

No benchmark scores are claimed without verification.

## 8. Recommendation Algorithm

1. Read the workload and quality requirement.
2. Filter eligible models using task-based rules.
3. Calculate estimated costs for each eligible model.
4. Evaluate supported caching and batch discounts.
5. Rank candidates by estimated optimized cost.
6. Display the top three recommendations.
7. Explain the selected optimization strategy.

Implementation:

src/lib/recommendation-engine.ts

src/lib/models.ts

src/lib/cost-engine.ts

## 9. Trade-Offs

Smaller models may reduce costs and latency but may
perform poorly on complex or unfamiliar tasks.

Frontier models may offer stronger capabilities but
can increase API expenditure.

Model suitability also depends on:

- Context window requirements.
- Output accuracy.
- Response latency.
- Tool-calling capabilities.
- Reliability.
- Domain-specific knowledge.

## 10. Limitations

- Quality tiers are heuristic.
- Benchmark-based validation remains incomplete.
- Model availability and pricing may change.
- Equivalent model performance is not guaranteed.
- The current catalog does not include three distinct
  tiers for every provider.
- Manual model comparisons may include models outside
  the automatic recommendation eligibility rules.

Users should evaluate representative production
prompts before switching models.

## 11. Future Improvements

- Task-specific benchmark integration.
- Automated model capability updates.
- Context-window validation.
- Side-by-side model response comparison.
- Workload-specific quality scoring.
- User-defined minimum accuracy requirements.
