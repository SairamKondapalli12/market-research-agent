import { Activity, ThumbsDown, ThumbsUp, Minus } from "lucide-react";
import SentimentGauge from "./SentimentGauge";

const LABEL_STYLES = {
  positive: { badge: "badge-success", icon: ThumbsUp },
  negative: { badge: "badge-danger", icon: ThumbsDown },
  neutral: { badge: "badge-neutral", icon: Minus },
};

export default function SentimentPanel({ sentiment = [] }) {
  if (!sentiment.length) {
    return (
      <section className="card">
        <header className="card-section-title">
          <Activity className="h-4 w-4 text-primary-600" />
          <span>Market Sentiment</span>
        </header>
        <p className="text-sm text-onyx-500 dark:text-onyx-400">
          No sentiment data available.
        </p>
      </section>
    );
  }

  return (
    <section className="card">
      <header className="card-section-title">
        <Activity className="h-4 w-4 text-primary-600" />
        <span>Market Sentiment</span>
        <span className="badge-neutral ml-auto">{sentiment.length}</span>
      </header>

      <div className="space-y-6">
        {sentiment.map((s) => {
          const style = LABEL_STYLES[s.label] || LABEL_STYLES.neutral;
          const Icon = style.icon;
          const dist = s.distribution || {};
          return (
            <div key={s.company} className="rounded-xl border border-onyx-200/70 p-4 dark:border-onyx-800">
              <div className="mb-3 flex items-center justify-between gap-3">
                <p className="truncate text-sm font-semibold text-onyx-900 dark:text-white">
                  {s.company}
                </p>
                <span className={style.badge}>
                  <Icon className="h-3 w-3" />
                  {s.label}
                </span>
              </div>

              <SentimentGauge score={s.score} />

              <div className="mt-3 grid grid-cols-3 gap-2 text-xs">
                <div className="rounded-md bg-success-50 px-2 py-1.5 text-center dark:bg-success-500/10">
                  <p className="font-semibold text-success-700 dark:text-success-400">
                    {dist.positive || 0}
                  </p>
                  <p className="text-onyx-500">Positive</p>
                </div>
                <div className="rounded-md bg-onyx-100 px-2 py-1.5 text-center dark:bg-onyx-800">
                  <p className="font-semibold text-onyx-700 dark:text-onyx-300">
                    {dist.neutral || 0}
                  </p>
                  <p className="text-onyx-500">Neutral</p>
                </div>
                <div className="rounded-md bg-danger-50 px-2 py-1.5 text-center dark:bg-danger-500/10">
                  <p className="font-semibold text-danger-700 dark:text-danger-400">
                    {dist.negative || 0}
                  </p>
                  <p className="text-onyx-500">Negative</p>
                </div>
              </div>

              {s.summary && (
                <p className="mt-3 text-sm leading-relaxed text-onyx-600 dark:text-onyx-400">
                  {s.summary}
                </p>
              )}

              {Array.isArray(s.drivers) && s.drivers.length > 0 && (
                <ul className="mt-3 space-y-1">
                  {s.drivers.map((d, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs text-onyx-600 dark:text-onyx-400">
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-primary-500" />
                      {d}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}