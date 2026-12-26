
import type { AIModel } from "../types/workload";

const checkedDate = "2026-12-26";

const sources = {
  openai: "https://developers.openai.com/api/docs/models/gpt-4.1-mini",
  anthropic: "https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6",
  haiku: "https://www.anthropic.com/claude-haiku-5-5",
  google: "https://ai.google.dev/gemini-api/docs/pricing",
  mistral: "https://docs.mistral.ai/inference/pricing",
  deepseek: "https://api-docs.deepseek.com/quick_start/pricing/",
};

export const AI_MODELS: AIModel[] = [
  {
    id: "gpt-4.1-mini",
    provider: "OpenAI",
    name: "GPT-4.1 Mini (Legacy)",
    inputPrice: 0.4,
    outputPrice: 1.6,
    cacheReadPrice: 0.1,
    tier: "mid",
    pricingUrl: sources.openai,
    checkedDate,
  },

  // Anthropic
  {
    id: "claude-opus-5-6",
    provider: "Anthropic",
    name: "Claude Opus 5.6",
    inputPrice: 4,
    outputPrice: 20,
    tier: "frontier",
    pricingUrl: sources.anthropic,
    checkedDate,
  },
  {
    id: "claude-sonnet-5-6",
    provider: "Anthropic",
    name: "Claude Sonnet 5.6",
    inputPrice: 2,
    outputPrice: 10,
    tier: "mid",
    pricingUrl: sources.anthropic,
    checkedDate,
  },
  {
    id: "claude-haiku-5-5",
    provider: "Anthropic",
    name: "Claude Haiku 5.5 (up to 100K input)",
    inputPrice: 0.1,
    outputPrice: 0.5,
    cacheReadPrice: 0.01,
    cacheWritePrice: 0.125,
    batchDiscount: 0.5,
    tier: "small",
    pricingUrl: sources.haiku,
    checkedDate,
  },

  // Google
  {
    id: "gemini-4-carbon",
    provider: "Google",
    name: "Gemini Carbon",
    inputPrice: 4,
    outputPrice: 20,
    cacheReadPrice: 0.2,
    batchDiscount: 0.5,
    tier: "frontier",
    pricingUrl: sources.google,
    checkedDate,
  },

  // Mistral
  {
    id: "mistral-large-4",
    provider: "Mistral",
    name: "Mistral Large 4",
    inputPrice: 0.7,
    outputPrice: 2.1,
    cacheReadPrice: 0.07,
    tier: "frontier",
    pricingUrl: sources.mistral,
    checkedDate,
  },
  {
    id: "mistral-small-4",
    provider: "Mistral",
    name: "Mistral Small 4",
    inputPrice: 0.15,
    outputPrice: 0.6,
    tier: "small",
    pricingUrl: sources.mistral,
    checkedDate,
  },
  {
    id: "ministral-3-8b",
    provider: "Mistral",
    name: "Ministral 3 8B",
    inputPrice: 0.15,
    outputPrice: 0.15,
    tier: "small",
    pricingUrl: sources.mistral,
    checkedDate,
  },

  // DeepSeek: conservative peak-hour pricing
  {
    id: "deepseek-flash",
    provider: "DeepSeek",
    name: "DeepSeek Flash (Peak)",
    inputPrice: 0.3,
    outputPrice: 1.2,
    cacheReadPrice: 0.006,
    tier: "mid",
    pricingUrl: sources.deepseek,
    checkedDate,
  },
  {
    id: "deepseek-v4-pro",
    provider: "DeepSeek",
    name: "DeepSeek V4 Pro (Peak)",
    inputPrice: 1.32,
    outputPrice: 3.96,
    cacheReadPrice: 0.044,
    tier: "frontier",
    pricingUrl: sources.deepseek,
    checkedDate,
  },

  // Hosted open-weight models via Mistral
  {
    id: "hosted-glm-5-4",
    provider: "Hosted Open Models",
    name: "GLM 5.4 via Mistral",
    inputPrice: 1.4,
    outputPrice: 4.4,
    cacheReadPrice: 0.18,
    tier: "frontier",
    pricingUrl: sources.mistral,
    checkedDate,
  },
  {
    id: "hosted-glm-5-3-flash",
    provider: "Hosted Open Models",
    name: "GLM 5.3 Flash via Mistral",
    inputPrice: 0.15,
    outputPrice: 0.5,
    cacheReadPrice: 0.03,
    tier: "small",
    pricingUrl: sources.mistral,
    checkedDate,
  },
];

export const PROVIDERS = [
  ...new Set(AI_MODELS.map((model) => model.provider)),
];

export function getModelById(id: string): AIModel | undefined {
  return AI_MODELS.find((model) => model.id === id);
}

export function getModelsByProvider(provider: string): AIModel[] {
  return AI_MODELS.filter(
    (model) => model.provider === provider
  );
}
