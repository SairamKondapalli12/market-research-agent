import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-24">
      {/* Background layers */}
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-[0.35] dark:hidden" />
      <div className="pointer-events-none absolute inset-0 hidden bg-grid-dark opacity-[0.35] dark:block" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[600px] bg-radial-primary" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-onyx-50 to-transparent dark:from-onyx-950" />

      <div className="relative page-shell">
        <div className="mx-auto max-w-4xl text-center">
          {/* Pill */}
          <div className="mb-6 inline-flex animate-slide-down items-center gap-2 rounded-full border border-primary-200 bg-white/70 px-3.5 py-1.5 text-xs font-medium text-primary-700 shadow-xs backdrop-blur-sm dark:border-primary-900 dark:bg-primary-950/40 dark:text-primary-300">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Autonomous competitive intelligence</span>
            <span className="h-1 w-1 rounded-full bg-primary-400" />
            <span className="text-primary-500 dark:text-primary-400">v1.0</span>
          </div>

          {/* Headline */}
          <h1 className="animate-slide-up text-balance text-5xl font-bold leading-[1.05] tracking-tight text-onyx-950 sm:text-6xl lg:text-7xl dark:text-white">
            Market research,
            <br />
            <span className="gradient-text">on autopilot.</span>
          </h1>

          {/* Subheadline */}
          <p className="mx-auto mt-6 max-w-2xl animate-slide-up text-balance text-lg leading-relaxed text-onyx-600 dark:text-onyx-400">
            Enter a company name. Six specialised AI agents discover competitors,
            extract market events, and deliver a full analyst-grade report in
            minutes — not weeks.
          </p>

          {/* CTAs */}
          <div className="mt-10 flex animate-slide-up flex-col items-center justify-center gap-3 sm:flex-row">
            <Link href="/register" className="btn-primary btn-lg group w-full sm:w-auto">
              Get Started
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>

        {/* Clean abstract graphic instead of fake dashboard */}
        <div className="relative mx-auto mt-16 max-w-4xl animate-slide-up">
          <div className="absolute inset-0 -top-4 rounded-3xl bg-gradient-to-b from-primary-500/10 to-transparent blur-2xl" />
          <div className="relative overflow-hidden rounded-2xl border border-onyx-200 bg-white p-8 shadow-lift dark:border-onyx-800 dark:bg-onyx-900">
            <div className="flex flex-col items-center justify-center space-y-4 py-12 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary-50 text-primary-600 dark:bg-primary-950/50 dark:text-primary-400">
                <Sparkles className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-semibold text-onyx-900 dark:text-white">
                AI-Driven Market Intelligence
              </h3>
              <p className="max-w-md text-sm text-onyx-500 dark:text-onyx-400">
                Our agents continuously analyze the web to provide you with real-time competitive intelligence, financial data, and market trends.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}