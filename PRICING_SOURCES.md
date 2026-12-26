# TokenWise AI — Pricing Sources

## Pricing Methodology

All prices are expressed in USD per one million tokens.

Catalog date: 2026-12-26

The following values are taken from the application's
configured pricing catalog. Independent verification of
all provider prices and pricing conditions is pending.

## 1. OpenAI

### GPT-4.1 Mini (Legacy)

- Input: $0.40
- Output: $1.60
- Cached input: $0.10
- Source: https://developers.openai.com/api/docs/models/gpt-4.1-mini

## 2. Anthropic

### Claude Opus 5.6

- Input: $4.00
- Output: $20.00
- Source: https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6

### Claude Sonnet 5.6

- Input: $2.00
- Output: $10.00
- Source: https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6

### Claude Haiku 5.5 (up to 100K input)

- Input: $0.10
- Output: $0.50
- Cache read: $0.01
- Cache write: $0.125
- Batch discount: 50%
- Source: https://www.anthropic.com/claude-haiku-5-5

## 3. Google Gemini

### Gemini Carbon

- Input: $4.00
- Output: $20.00
- Cache read: $0.20
- Batch discount: 50%
- Source: https://ai.google.dev/gemini-api/docs/pricing

## 4. Mistral AI

### Mistral Large 4

- Input: $0.70
- Output: $2.10
- Cache read: $0.07

### Mistral Small 4

- Input: $0.15
- Output: $0.60

### Ministral 3 8B

- Input: $0.15
- Output: $0.15

Source for Mistral models:
https://docs.mistral.ai/inference/pricing

## 5. DeepSeek

### DeepSeek Flash (Peak)

- Input: $0.30
- Output: $1.20
- Cache read: $0.006

### DeepSeek V4 Pro (Peak)

- Input: $1.32
- Output: $3.96
- Cache read: $0.044

Source for DeepSeek models:
https://api-docs.deepseek.com/quick_start/pricing/

The catalog uses configured peak-hour pricing rather
than assuming off-peak discounts.

## 6. Hosted Open-Weight Models

### GLM 5.4 via Mistral

- Input: $1.40
- Output: $4.40
- Cache read: $0.18

### GLM 5.3 Flash via Mistral

- Input: $0.15
- Output: $0.50
- Cache read: $0.03

Source:
https://docs.mistral.ai/inference/pricing

## 7. Optimization Assumptions

### Prompt Caching

Caching savings are estimated using the repeated
input prefix and configured cache-read price.

The current calculation excludes cache creation,
storage charges, and cache misses.

### Batch Processing

Batch discounts apply only to the percentage of
requests that can tolerate delayed processing.

Discounts are applied only where configured.

### Avoiding Double Counting

The engine first calculates the alternative model cost.

It then selects the larger supported caching or batch
discount rather than assuming both can be combined.

### Smart Routing

Routing savings are calculated as a separate simulation
using a configurable percentage of simpler requests.

### Committed Capacity

A hypothetical 20% discount is used as specified
in the Credex assignment.

This is an illustrative Meterline scenario, not an
actual provider offer or commercial agreement.

## 8. Limitations

- Provider prices may change.
- Pricing tiers may depend on context length.
- Regional pricing and taxes are excluded.
- Cache creation and storage charges are excluded.
- Model availability requires periodic verification.
- Missing discount information is not treated as a
  guaranteed discount.
- Not every provider currently has all three required
  model tiers in the catalog.
- Actual API bills may differ from calculated estimates.

## 9. Catalog Maintenance

Pricing configuration is maintained in:

src/lib/models.ts

Before updating the catalog:

1. Check the official provider pricing page.
2. Confirm the model name and availability.
3. Verify input, output, caching and batch prices.
4. Record the actual verification date.
5. Update affected automated tests.
6. Document any pricing assumptions.

TokenWise AI provides estimated costs, not guaranteed
provider billing amounts.
