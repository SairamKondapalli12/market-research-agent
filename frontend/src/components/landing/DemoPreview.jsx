import { Check, TrendingUp, Zap } from "lucide-react";

const HIGHLIGHTS = [
  "Live agent activity log with per-agent status",
  "Structured SWOT matrix per competitor",
  "Chronological intelligence event timeline",
  "Source attribution on every claim",
  "Confidence score with rationale",
  "One-click export to Markdown or JSON",
];

export default function DemoPreview() {
  return (
    <section className="py-24">
      <div className="page-shell">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          <div>
            <p className="section-eyebrow">Built for analysts</p>
            <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight text-onyx-950 sm:text-4xl dark:text-white">
              Every insight. Every source. Every time.
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-onyx-600 dark:text-onyx-400">
              Reports are structured like analyst deliverables — not raw AI
              output. Every section is designed to be scanned, shared, and
              acted upon.
            </p>

            <ul className="mt-8 space-y-3">
              {HIGHLIGHTS.map((h) => (
                <li key={h} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary-100 dark:bg-primary-950/60">
                    <Check className="h-3 w-3 text-primary-700 dark:text-primary-400" strokeWidth={3} />
                  </span>
                  <span className="text-sm text-onyx-700 dark:text-onyx-300">
                    {h}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Mock report card */}
          <div className="relative">
            <div className="absolute -inset-6 rounded-3xl bg-gradient-to-br from-primary-500/10 to-primary-700/5 blur-2xl" />
            <div className="relative overflow-hidden rounded-2xl border border-onyx-200 bg-white shadow-lift dark:border-onyx-800 dark:bg-onyx-900">
              <div className="border-b border-onyx-200 bg-onyx-50 px-5 py-3 dark:border-onyx-800 dark:bg-onyx-950">
                <p className="text-sm font-semibold text-onyx-900 dark:text-white">
                  Market Research Report: OpenAI
                </p>
                <p className="text-xs text-onyx-500">
                  Generated in 3m 12s · Confidence 87/100
                </p>
              </div>

              <div className="space-y-4 p-5">
                <div className="flex items-center justify-between rounded-lg bg-primary-50 px-3 py-2 dark:bg-primary-950/40">
                  <div className="flex items-center gap-2">
                    <Zap className="h-3.5 w-3.5 text-primary-600 dark:text-primary-400" />
                    <span className="text-xs font-semibold text-primary-900 dark:text-primary-200">
                      Executive Summary
                    </span>
                  </div>
                  <span className="text-xs text-primary-600 dark:text-primary-400">
                    Ready
                  </span>
                </div>

                <div className="rounded-lg border border-onyx-200 p-4 dark:border-onyx-800">
                  <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-onyx-500">
                    SWOT · Anthropic
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    {[
                      { k: "Strengths", v: "5", c: "text-success-600" },
                      { k: "Weaknesses", v: "3", c: "text-danger-600" },
                      { k: "Opportunities", v: "6", c: "text-primary-600" },
                      { k: "Threats", v: "4", c: "text-warning-600" },
                    ].map((s) => (
                      <div
                        key={s.k}
                        className="rounded-md bg-onyx-50 px-2 py-1.5 dark:bg-onyx-950/60"
                      >
                        <p className="text-[10px] font-medium uppercase tracking-wider text-onyx-500">
                          {s.k}
                        </p>
                        <p className={`text-sm font-semibold ${s.c}`}>
                          {s.v} items
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between rounded-lg border border-onyx-200 p-3 dark:border-onyx-800">
                  <div className="flex items-center gap-2">
                    <TrendingUp className="h-4 w-4 text-primary-600" />
                    <span className="text-xs font-medium text-onyx-700 dark:text-onyx-300">
                      Trend detected
                    </span>
                  </div>
                  <span className="text-xs text-onyx-500">
                    Enterprise AI adoption ↗
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}