import { FileText, Search, Sparkles, Target } from "lucide-react";

const STEPS = [
  {
    n: "01",
    icon: Target,
    title: "Enter a company",
    desc: "Type any company or product name. Optionally specify industry and known competitors.",
  },
  {
    n: "02",
    icon: Search,
    title: "Agents research",
    desc: "The researcher agent discovers competitors and scrapes real sources in seconds.",
  },
  {
    n: "03",
    icon: Sparkles,
    title: "Analysis runs",
    desc: "Events are classified, scored, and structured into SWOT and trend analyses.",
  },
  {
    n: "04",
    icon: FileText,
    title: "Report is ready",
    desc: "A complete intelligence report with sources, timelines and recommendations.",
  },
];

export default function HowItWorks() {
  return (
    <section
      id="how"
      className="border-y border-onyx-200 bg-white py-24 dark:border-onyx-800 dark:bg-onyx-950"
    >
      <div className="page-shell">
        <div className="mx-auto max-w-3xl text-center">
          <p className="section-eyebrow">How it works</p>
          <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight text-onyx-950 sm:text-4xl dark:text-white">
            From question to report in four steps.
          </h2>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s, i) => (
            <div key={s.n} className="relative">
              {i < STEPS.length - 1 && (
                <div className="absolute left-full top-8 hidden h-px w-6 bg-gradient-to-r from-onyx-300 to-transparent lg:block dark:from-onyx-700" />
              )}
              <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-primary-500 to-primary-700 shadow-glow-sm">
                <s.icon className="h-6 w-6 text-white" strokeWidth={2.2} />
                <span className="absolute -bottom-2 -right-2 rounded-lg bg-onyx-950 px-2 py-0.5 text-[10px] font-semibold tracking-wider text-white dark:bg-white dark:text-onyx-950">
                  {s.n}
                </span>
              </div>
              <h3 className="mt-5 text-base font-semibold text-onyx-950 dark:text-white">
                {s.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-onyx-600 dark:text-onyx-400">
                {s.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}