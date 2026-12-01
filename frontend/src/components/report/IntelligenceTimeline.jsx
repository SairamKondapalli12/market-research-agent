import { Activity } from "lucide-react";
import { formatDate, significanceLabel } from "@/utils/formatters";
import { EVENT_TYPE_LABELS, SIGNIFICANCE_COLORS } from "@/utils/constants";

export default function IntelligenceTimeline({ events = [] }) {
  if (!events.length) {
    return (
      <section className="card">
        <header className="card-section-title">
          <Activity className="h-4 w-4 text-primary-600" />
          <span>Intelligence Events</span>
        </header>
        <p className="text-sm text-onyx-500">No events detected.</p>
      </section>
    );
  }

  return (
    <section className="card">
      <header className="card-section-title">
        <Activity className="h-4 w-4 text-primary-600" />
        <span>Intelligence Events</span>
        <span className="badge-neutral ml-auto">{events.length}</span>
      </header>
      <ul className="space-y-3">
        {events.slice(0, 30).map((e, i) => {
          const label = significanceLabel(e.significance);
          const dot = SIGNIFICANCE_COLORS[label] || "bg-onyx-400";
          return (
            <li
              key={e.id || i}
              className="flex items-start gap-3 rounded-xl border border-onyx-200/70 bg-white p-4 transition-colors hover:bg-onyx-50/60 dark:border-onyx-800 dark:bg-onyx-900"
            >
              <span className={`mt-2 h-2.5 w-2.5 shrink-0 rounded-full ${dot} ring-4 ring-white dark:ring-onyx-900`} />
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="badge-primary">
                    {EVENT_TYPE_LABELS[e.event_type] || e.event_type}
                  </span>
                  <span className="text-xs font-medium text-onyx-700 dark:text-onyx-300">
                    {e.company}
                  </span>
                  <span className="text-xs text-onyx-400">·</span>
                  <span className="text-xs text-onyx-500">
                    {formatDate(e.event_date || e.created_at)}
                  </span>
                </div>
                <p className="mt-2 text-sm text-onyx-800 dark:text-onyx-200">{e.title}</p>
                {e.source_url && (
                  <a
                    className="mt-1 inline-block text-xs text-primary-600 hover:text-primary-700 dark:text-primary-400"
                    href={e.source_url}
                    target="_blank"
                    rel="noreferrer"
                  >
                    View source
                  </a>
                )}
              </div>
              <span className="shrink-0 text-xs font-semibold text-onyx-500">
                {e.significance}/10
              </span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}