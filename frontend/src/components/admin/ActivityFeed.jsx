import { Activity, AlertCircle, CheckCircle2, Info, User } from "lucide-react";
import EmptyState from "@/components/common/EmptyState";

const ICON_MAP = {
  success: CheckCircle2,
  error: AlertCircle,
  warning: AlertCircle,
  info: Info,
  user: User,
  system: Activity,
};

const COLOR_MAP = {
  success: "text-success-600 bg-success-50 dark:bg-success-500/10",
  error: "text-danger-600 bg-danger-50 dark:bg-danger-500/10",
  warning: "text-warning-600 bg-warning-50 dark:bg-warning-500/10",
  info: "text-primary-600 bg-primary-50 dark:bg-primary-950/50",
  user: "text-primary-600 bg-primary-50 dark:bg-primary-950/50",
  system: "text-onyx-600 bg-onyx-100 dark:bg-onyx-800",
};

export default function ActivityFeed({ events = [] }) {
  if (!events.length) {
    return (
      <div className="card">
        <EmptyState
          icon={Activity}
          title="No activity yet"
          description="System events, logins, and admin actions will appear here."
        />
      </div>
    );
  }

  return (
    <div className="card">
      <h2 className="card-section-title">
        <Activity className="h-4 w-4 text-primary-600" />
        <span>Recent Activity</span>
      </h2>
      <ul className="divide-y divide-onyx-100 dark:divide-onyx-800/60">
        {events.map((e, i) => {
          const Icon = ICON_MAP[e.type] || ICON_MAP.info;
          const color = COLOR_MAP[e.type] || COLOR_MAP.info;
          return (
            <li key={e.id || i} className="flex items-start gap-3 py-3">
              <div
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${color}`}
              >
                <Icon className="h-4 w-4" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm text-onyx-800 dark:text-onyx-200">
                  <span className="font-medium text-onyx-900 dark:text-white">
                    {e.actor || "System"}
                  </span>{" "}
                  {e.action}
                </p>
                <p className="mt-0.5 text-xs text-onyx-500 dark:text-onyx-400">
                  {e.time || "just now"}
                  {e.target && (
                    <>
                      {" · "}
                      <span className="font-medium">{e.target}</span>
                    </>
                  )}
                </p>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}