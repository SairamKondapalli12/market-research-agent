import { ShieldCheck, Zap, BrainCircuit } from "lucide-react";

const FEATURES = [
  {
    icon: BrainCircuit,
    title: "Multi-Agent Architecture",
    desc: "Six specialised AI agents work in sequence to gather, analyze, and compose intelligence reports.",
  },
  {
    icon: Zap,
    title: "Real-Time Processing",
    desc: "Watch the AI agents work live via WebSocket streaming. Get reports in minutes, not weeks.",
  },
  {
    icon: ShieldCheck,
    title: "Source-Verified Data",
    desc: "Every claim and intelligence event is backed by a direct URL to the original source.",
  },
];

export default function Testimonials() {
  return (
    <section className="border-y border-onyx-200 bg-white py-24 dark:border-onyx-800 dark:bg-onyx-950">
      <div className="page-shell">
        <div className="mx-auto max-w-3xl text-center">
          <p className="section-eyebrow">Why Choose Us</p>
          <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight text-onyx-950 sm:text-4xl dark:text-white">
            Built for accuracy and speed.
          </h2>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {FEATURES.map((f) => (
            <div
              key={f.title}
              className="flex flex-col rounded-2xl border border-onyx-200 bg-white p-6 dark:border-onyx-800 dark:bg-onyx-900"
            >
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary-50 text-primary-600 dark:bg-primary-950/50 dark:text-primary-400">
                <f.icon className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-semibold text-onyx-900 dark:text-white">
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