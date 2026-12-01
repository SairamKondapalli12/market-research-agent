import { Clock, FileText, Search, Zap } from "lucide-react";

function formatElapsed(seconds) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  if (m === 0) return `${s}s`;
  return `${m}m ${s}s`;
}

export default function ResearchStatsBar({ elapsed, sources = 0, events = 0, status }) {
  const stats = [
    {
      icon: Clock,
      label: "Elapsed",
      value: formatElapsed(elapsed),
      accent: "text-primary-600 dark:text-primary-400",
    },
    {
      icon: Search,
      label: "Sources",
      value: sources,
      accent: "text-onyx-600 dark:text-onyx-300",
    },
    {
      icon: Zap,
      label: "Events",
      value: events,
      accent: "text-onyx-600 dark:text-onyx-300",
    },
    {
      icon: FileText,
      label: "Status",
      value: status || "—",
      accent: status === "completed" ? "text-success-600" : "text-primary-600",
    },
  ];

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {stats.map((s) => (
        <div
          key={s.label}
          className="flex items-center gap-3 rounded-xl border border-onyx-200 bg-white p-3 dark:border-onyx-800 dark:bg-onyx-900"
        >
          <s.icon className={`h-4 w-4 shrink-0 ${s.accent}`} />
          <div className="min-w-0">
            <p className="text-[10px] font-medium uppercase tracking-wider text-onyx-500">
              {s.label}
            </p>
            <p className="truncate text-sm font-semibold capitalize text-onyx-900 dark:text-white">
              {s.value}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}