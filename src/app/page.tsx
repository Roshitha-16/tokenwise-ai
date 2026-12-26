
export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <nav className="flex items-center justify-between border-b border-slate-800 px-6 py-5 md:px-12">
        <h1 className="text-2xl font-bold text-emerald-400">
          TokenWise AI
        </h1>
        <a href="#optimizer" className="text-sm text-slate-300">
          Cost Optimizer
        </a>
      </nav>

      <section className="mx-auto max-w-5xl px-6 py-24 text-center">
        <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-2 text-sm text-emerald-400">
          AI Cost Intelligence
        </span>

        <h2 className="mt-8 text-5xl font-bold leading-tight md:text-7xl">
          Smarter AI.
          <br />
          <span className="text-emerald-400">
            Lower Costs.
          </span>
        </h2>

        <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-400">
          Analyze your LLM workloads, compare AI models,
          and discover opportunities to reduce your API spending.
        </p>

        <a
          href="#optimizer"
          className="mt-8 inline-block rounded-xl bg-emerald-400 px-8 py-4 font-semibold text-slate-950 hover:bg-emerald-300"
        >
          Optimize My AI Costs
        </a>

        <p className="mt-4 text-sm text-slate-400">
          Free to use. No login required.
        </p>
      </section>

      <section className="mx-auto grid max-w-6xl gap-6 px-6 md:grid-cols-3">
        {[
          {
            title: "Compare AI Models",
            description:
              "Explore pricing across leading AI providers."
          },
          {
            title: "Reduce API Costs",
            description:
              "Discover savings through caching, batching and routing."
          },
          {
            title: "AI-Powered Intake",
            description:
              "Describe your workload using plain English."
          }
        ].map((feature) => (
          <article
            key={feature.title}
            className="rounded-2xl border border-slate-800 bg-slate-900 p-6"
          >
            <h3 className="text-xl font-semibold text-emerald-400">
              {feature.title}
            </h3>
            <p className="mt-3 text-slate-400">
              {feature.description}
            </p>
          </article>
        ))}
      </section>

      <section
        id="optimizer"
        className="mx-auto max-w-4xl px-6 py-20"
      >
        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-8">
          <h2 className="text-3xl font-bold">
            Analyze Your Workload
          </h2>

          <p className="mt-3 text-slate-400">
            Tell us how you currently use AI.
          </p>

          <label htmlFor="workload" className="mt-6 block">
            Workload description
          </label>

          <textarea
            id="workload"
            className="mt-3 h-40 w-full rounded-xl border border-slate-700 bg-slate-950 p-4 text-white outline-none focus:border-emerald-400"
            placeholder="Example: We use GPT models for 40,000 customer support requests every month..."
          />

          <p className="mt-4 text-sm text-slate-400">
            AI analysis and cost calculations coming next.
          </p>
        </div>
      </section>

      <footer className="border-t border-slate-800 p-6 text-center text-sm text-slate-400">
        © 2026 TokenWise AI | LLM Cost Optimizer
      </footer>
    </main>
  );
}
