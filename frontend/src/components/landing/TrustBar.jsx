import { Brain, Globe, Sparkles, Zap } from "lucide-react";

const PARTNERS = [
  { icon: Brain, label: "Google Gemini" },
  { icon: Globe, label: "Tavily Search" },
  { icon: Zap, label: "Playwright" },
  { icon: Sparkles, label: "CrewAI" },
];

export default function TrustBar() {
  return (
    <section className="border-y border-onyx-200 bg-white/50 py-8 backdrop-blur-sm dark:border-onyx-800 dark:bg-onyx-950/50">
      <div className="page-shell">
        <p className="mb-6 text-center text-xs font-semibold uppercase tracking-widest text-onyx-400">
          Built with the tools trusted by modern AI teams
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
          {PARTNERS.map((p) => (
            <div
              key={p.label}
              className="flex items-center gap-2 text-onyx-500 transition-colors hover:text-onyx-900 dark:text-onyx-500 dark:hover:text-onyx-200"
            >
              <p.icon className="h-4 w-4" />
              <span className="text-sm font-medium">{p.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}