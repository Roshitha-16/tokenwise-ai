
import {
  Sparkles,
  BarChart3,
  TrendingDown,
  ArrowRight,
  Zap,
} from "lucide-react";

import WorkloadCalculator from "@/components/WorkloadCalculator";

const features = [
  {
    title: "Compare AI Models",
    description:
      "Explore pricing across leading AI providers and find cost-effective alternatives.",
    icon: BarChart3,
  },
  {
    title: "Reduce API Costs",
    description:
      "Discover potential savings through prompt caching, batch processing and smart routing.",
    icon: TrendingDown,
  },
  {
    title: "AI-Powered Intake",
    description:
      "Describe your workload using plain English and let Gemini extract the details.",
    icon: Sparkles,
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">

      {/* Navigation */}

      <header className="border-b border-slate-800">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">

          <a href="#" className="flex items-center gap-3">
            <div className="rounded-xl bg-emerald-400 p-2">
              <Zap
                size={24}
                className="text-slate-950"
              />
            </div>

            <span className="text-xl font-bold">
              TokenWise
              <span className="text-emerald-400">
                {" "}AI
              </span>
            </span>
          </a>

          <a
            href="#optimizer"
            className="rounded-lg border border-slate-700 px-4 py-2 text-sm font-medium transition hover:border-emerald-400 hover:text-emerald-400"
          >
            Cost Optimizer
          </a>

        </nav>
      </header>

      {/* Hero Section */}

      <section className="mx-auto max-w-5xl px-6 py-24 text-center">

        <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-2 text-sm text-emerald-400">
          <Sparkles size={16} />
          AI Cost Intelligence
        </div>

        <h1 className="mt-8 text-5xl font-extrabold tracking-tight md:text-7xl">
          Smarter AI.

          <span className="mt-2 block text-emerald-400">
            Lower Costs.
          </span>
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-slate-400">
          Analyze your LLM workloads, compare AI models,
          and discover opportunities to reduce your API
          spending with intelligent cost optimization.
        </p>

        <a
          href="#optimizer"
          className="mt-8 inline-flex items-center gap-3 rounded-xl bg-emerald-400 px-7 py-4 font-bold text-slate-950 transition hover:bg-emerald-300"
        >
          Optimize My AI Costs
          <ArrowRight size={20} />
        </a>

        <p className="mt-4 text-sm text-slate-500">
          Free to use. No login required.
        </p>

      </section>

      {/* Features */}

      <section className="mx-auto grid max-w-7xl gap-6 px-6 pb-20 md:grid-cols-3">

        {features.map((feature) => {
          const Icon = feature.icon;

          return (
            <article
              key={feature.title}
              className="rounded-2xl border border-slate-800 bg-slate-900 p-6 transition hover:border-emerald-500/40"
            >

              <div className="inline-flex rounded-xl bg-emerald-500/10 p-3">
                <Icon
                  size={26}
                  className="text-emerald-400"
                />
              </div>

              <h2 className="mt-5 text-xl font-bold">
                {feature.title}
              </h2>

              <p className="mt-3 text-sm leading-relaxed text-slate-400">
                {feature.description}
              </p>

            </article>
          );
        })}

      </section>

      {/* Workload Optimizer */}

      <section
        id="optimizer"
        className="scroll-mt-8 border-t border-slate-800 bg-slate-900/30 py-16"
      >

        <div className="mx-auto max-w-7xl px-6">

          <div className="text-center">

            <h2 className="text-3xl font-bold md:text-4xl">
              Analyze Your Workload
            </h2>

            <p className="mt-3 text-slate-400">
              Describe your AI usage or manually enter
              your workload details to estimate costs
              and potential savings.
            </p>

          </div>

          <div className="mt-8 rounded-3xl border border-slate-800 bg-slate-950 p-5 md:p-8">

            <WorkloadCalculator />

          </div>

        </div>

      </section>

      {/* Footer */}

      <footer className="border-t border-slate-800 py-10">

        <div className="mx-auto max-w-7xl px-6 text-center">

          <h3 className="text-xl font-bold">
            TokenWise
            <span className="text-emerald-400">
              {" "}AI
            </span>
          </h3>

          <p className="mt-2 text-sm text-slate-400">
            Smarter AI decisions. Better cost efficiency.
          </p>

          <p className="mt-5 text-xs text-slate-500">
            © 2026 TokenWise AI | LLM Cost Optimizer
          </p>

        </div>

      </footer>

    </main>
  );
}
