import { Brain, Globe, Sparkles, Zap } from "lucide-react";
import LandingNavbar from "@/components/landing/LandingNavbar";
import LandingFooter from "@/components/landing/LandingFooter";

const STACK = [
  { icon: Brain, name: "Google Gemini", role: "LLM reasoning & composition" },
  { icon: Globe, name: "Tavily", role: "Real-time web search" },
  { icon: Zap, name: "Playwright", role: "Headless browser scraping" },
  { icon: Sparkles, name: "CrewAI", role: "Multi-agent orchestration" },
];

export default function AboutPage() {
  return (
    <>
      <LandingNavbar />
      <main className="bg-onyx-50 pt-32 pb-24 dark:bg-onyx-950">
        <div className="page-shell max-w-3xl">
          <p className="section-eyebrow">About</p>
          <h1 className="mt-3 text-balance text-4xl font-bold tracking-tight text-onyx-950 sm:text-5xl dark:text-white">
            Built for teams that move fast.
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-onyx-600 dark:text-onyx-400">
            AI Market Research is a graduate capstone project exploring how
            autonomous AI agents can transform competitive intelligence
            workflows. It combines four specialised agents with live web
            data to produce analyst-grade reports in minutes.
          </p>

          <h2 className="mt-16 text-2xl font-bold tracking-tight text-onyx-950 dark:text-white">
            Technology
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {STACK.map((s) => (
              <div
                key={s.name}
                className="card"
              >
                <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary-50 text-primary-600 ring-1 ring-primary-100 dark:bg-primary-950/50 dark:text-primary-400 dark:ring-primary-900">
                  <s.icon className="h-4 w-4" />
                </div>
                <p className="text-sm font-semibold text-onyx-900 dark:text-white">
                  {s.name}
                </p>
                <p className="mt-1 text-xs text-onyx-500 dark:text-onyx-400">
                  {s.role}
                </p>
              </div>
            ))}
          </div>
        </div>
      </main>
      <LandingFooter />
    </>
  );
}