import { ArrowRight, Target, Zap } from "lucide-react";
import { useOnePager } from "@/hooks/useOnePager";

export default function OnePager({ reportId }) {
  const { onepager, isLoading } = useOnePager(reportId, true);

  if (isLoading) {
    return (
      <div className="card">
        <div className="skeleton h-6 w-1/2" />
        <div className="mt-4 skeleton h-4 w-full" />
        <div className="mt-2 skeleton h-4 w-2/3" />
      </div>
    );
  }

  if (!onepager) return null;

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary-600 via-primary-700 to-onyx-950 p-8 shadow-lift">
        <div className="pointer-events-none absolute inset-0 bg-grid-dark opacity-20" />
        <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-primary-400/30 blur-3xl" />

        <div className="relative">
          <p className="text-[11px] font-semibold uppercase tracking-widest text-primary-200">
            60-Second Brief
          </p>
          <h1 className="mt-3 max-w-3xl text-2xl font-bold leading-tight text-white sm:text-3xl">
            {onepager.headline || onepager.title}
          </h1>
        </div>
      </div>

      <section className="card">
        <header className="card-section-title">
          <Target className="h-4 w-4 text-primary-600" />
          <span>Key Points</span>
        </header>
        <ul className="space-y-3">
          {onepager.key_points.map((p, i) => (
            <li key={i} className="flex items-start gap-3">
              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary-100 text-xs font-semibold text-primary-700 dark:bg-primary-950/50 dark:text-primary-300">
                {i + 1}
              </span>
              <p className="text-sm leading-relaxed text-onyx-800 dark:text-onyx-200">
                {p}
              </p>
            </li>
          ))}
        </ul>
      </section>

      {onepager.action && (
        <section className="card border-primary-200 bg-primary-50/50 dark:border-primary-900 dark:bg-primary-950/30">
          <header className="card-section-title">
            <Zap className="h-4 w-4 text-primary-600" />
            <span>Recommended Action</span>
          </header>
          <div className="flex items-center gap-3 text-sm text-onyx-900 dark:text-white">
            <ArrowRight className="h-4 w-4 text-primary-600" />
            <p className="font-medium">{onepager.action}</p>
          </div>
        </section>
      )}
    </div>
  );
}