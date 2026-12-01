import { Check, Circle, Loader2 } from "lucide-react";

const ICONS = {
  manager: "◎",
  researcher: "⌕",
  analyst: "∑",
  report: "✎",
};

export default function AgentStatusCard({ agent, index }) {
  const { label, desc, status, progress } = agent;

  const styles = {
    idle: {
      card: "border-onyx-200 bg-white dark:border-onyx-800 dark:bg-onyx-900",
      badge: "badge-neutral",
      badgeText: "Idle",
      icon: "bg-onyx-100 text-onyx-500 dark:bg-onyx-800 dark:text-onyx-400",
    },
    running: {
      card: "border-primary-300 bg-primary-50/50 shadow-glow-sm dark:border-primary-800 dark:bg-primary-950/30",
      badge: "badge-primary",
      badgeText: "Running",
      icon: "bg-primary-600 text-white shadow-glow-sm",
    },
    completed: {
      card: "border-success-500/30 bg-success-50/30 dark:border-success-500/20 dark:bg-success-500/5",
      badge: "badge-success",
      badgeText: "Complete",
      icon: "bg-success-600 text-white",
    },
  };
  const s = styles[status] || styles.idle;

  return (
    <div className={`relative rounded-xl border p-4 transition-all duration-300 ${s.card}`}>
      <div className="flex items-start gap-3">
        <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg font-mono text-sm font-bold ${s.icon}`}>
          {status === "completed" ? (
            <Check className="h-4 w-4" strokeWidth={3} />
          ) : status === "running" ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <span>{ICONS[agent.id] || "•"}</span>
          )}
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-2">
            <p className="truncate text-sm font-semibold text-onyx-900 dark:text-white">
              {label}
            </p>
            <span className={`${s.badge} shrink-0`}>{s.badgeText}</span>
          </div>
          <p className="mt-0.5 truncate text-xs text-onyx-500 dark:text-onyx-400">
            {desc}
          </p>

          {status === "running" && (
            <div className="mt-2.5">
              <div className="h-1 overflow-hidden rounded-full bg-onyx-200 dark:bg-onyx-800">
                <div
                  className="h-full rounded-full bg-primary-500 transition-all duration-500"
                  style={{ width: `${Math.max(2, progress)}%` }}
                />
              </div>
            </div>
          )}
        </div>
      </div>

      {status === "running" && (
        <span className="absolute -right-1 -top-1 flex h-3 w-3">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary-400 opacity-75" />
          <span className="relative inline-flex h-3 w-3 rounded-full bg-primary-500" />
        </span>
      )}
    </div>
  );
}