import {
  Brain,
  FileText,
  Globe,
  Layers,
  Search,
  Star,
  TrendingUp,
  Zap,
} from "lucide-react";

const FEATURES = [
  {
    icon: Brain,
    title: "Multi-Agent Research",
    desc: "Four specialised agents plan, search, analyse and compose — coordinated by a manager agent.",
  },
  {
    icon: Globe,
    title: "Real-Time Web Data",
    desc: "Live Tavily search and headless Playwright scraping pull fresh, verifiable sources.",
  },
  {
    icon: TrendingUp,
    title: "Structured SWOT",
    desc: "Automated strengths, weaknesses, opportunities and threats analysis per competitor.",
  },
  {
    icon: Zap,
    title: "Significance Scoring",
    desc: "Every event is classified and scored 1–10, so you always see what matters most.",
  },
  {
    icon: Star,
    title: "Watchlist & Alerts",
    desc: "Monitor competitors on a schedule and get notified when something changes.",
  },
  {
    icon: Search,
    title: "Semantic Search",
    desc: "Search your stored intelligence by meaning — not just keywords.",
  },
  {
    icon: FileText,
    title: "Export Anywhere",
    desc: "Download reports as Markdown or JSON for handoff to any tool.",
  },
  {
    icon: Layers,
    title: "Full Audit Trail",
    desc: "Every source, every agent action, every event — logged and traceable.",
  },
];

export default function FeatureGrid() {
  return (
    <section id="features" className="py-24">
      <div className="page-shell">
        <div className="mx-auto max-w-3xl text-center">
          <p className="section-eyebrow">Capabilities</p>
          <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight text-onyx-950 sm:text-4xl dark:text-white">
            Everything a competitive analyst needs.
          </h2>
          <p className="mt-4 text-balance text-lg text-onyx-600 dark:text-onyx-400">
            A complete intelligence platform — from live discovery to
            executive-ready output.
          </p>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((f) => (
            <div
              key={f.title}
              className="group relative rounded-2xl border border-onyx-200 bg-white p-6 transition-all duration-200 hover:-translate-y-1 hover:border-primary-300 hover:shadow-lift dark:border-onyx-800 dark:bg-onyx-900 dark:hover:border-primary-800"
            >
              <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary-50 text-primary-600 ring-1 ring-primary-100 transition-transform group-hover:scale-105 dark:bg-primary-950/50 dark:text-primary-400 dark:ring-primary-900">
                <f.icon className="h-5 w-5" strokeWidth={2.2} />
              </div>
              <h3 className="text-base font-semibold text-onyx-950 dark:text-white">
                {f.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-onyx-600 dark:text-onyx-400">
                {f.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}