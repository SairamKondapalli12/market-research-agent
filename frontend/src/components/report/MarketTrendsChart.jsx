import { TrendingUp } from "lucide-react";

export default function MarketTrendsChart({ trends }) {
  const list = trends?.trends || [];
  if (!list.length) {
    return (
      <section className="card">
        <header className="card-section-title">
          <TrendingUp className="h-4 w-4 text-primary-600" />
          <span>Market Trends</span>
        </header>
        <p className="text-sm text-onyx-500">No trends detected.</p>
      </section>
    );
  }

  return (
    <section className="card">
      <header className="card-section-title">
        <TrendingUp className="h-4 w-4 text-primary-600" />
        <span>Market Trends</span>
      </header>
      <ul className="space-y-3">
        {list.map((t, i) => (
          <li
            key={i}
            className="rounded-xl border border-onyx-200/70 bg-gradient-to-br from-white to-primary-50/30 p-4 dark:border-onyx-800 dark:from-onyx-900 dark:to-primary-950/20"
          >
            {typeof t === "string" ? (
              <p className="text-sm text-onyx-800 dark:text-onyx-200">{t}</p>
            ) : (
              <>
                <div className="mb-1 flex items-center justify-between">
                  <p className="text-sm font-semibold text-onyx-900 dark:text-white">
                    {t.name}
                  </p>
                  {t.direction && (
                    <span
                      className={
                        t.direction === "up"
                          ? "badge-success"
                          : t.direction === "down"
                          ? "badge-danger"
                          : "badge-neutral"
                      }
                    >
                      {t.direction}
                    </span>
                  )}
                </div>
                <p className="text-sm text-onyx-600 dark:text-onyx-400">
                  {t.description}
                </p>
              </>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}