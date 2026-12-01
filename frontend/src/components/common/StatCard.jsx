import { ArrowDown, ArrowUp } from "lucide-react";

export default function StatCard({ icon: Icon, label, value, delta, accent = "primary" }) {
  const accents = {
    primary: "from-primary-500 to-primary-700",
    success: "from-success-500 to-success-700",
    warning: "from-warning-500 to-warning-700",
    danger: "from-danger-500 to-danger-700",
  };
  const gradient = accents[accent] || accents.primary;

  return (
    <div className="card group relative overflow-hidden">
      <div className="flex items-start justify-between">
        <div className="min-w-0">
          <p className="text-[11px] font-medium uppercase tracking-wider text-onyx-500">
            {label}
          </p>
          <p className="mt-2 text-3xl font-semibold tracking-tight text-onyx-950 dark:text-white">
            {value}
          </p>
          {delta != null && (
            <p
              className={`mt-1.5 flex items-center gap-1 text-xs font-medium ${
                delta >= 0 ? "text-success-600" : "text-danger-600"
              }`}
            >
              {delta >= 0 ? (
                <ArrowUp className="h-3 w-3" />
              ) : (
                <ArrowDown className="h-3 w-3" />
              )}
              {Math.abs(delta)}% vs last week
            </p>
          )}
        </div>
        <div
          className={`flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${gradient} shadow-glow-sm transition-transform group-hover:scale-105`}
        >
          <Icon className="h-4 w-4 text-white" strokeWidth={2.5} />
        </div>
      </div>
      <div className="pointer-events-none absolute -bottom-8 -right-8 h-24 w-24 rounded-full bg-gradient-to-br from-primary-100/40 to-transparent blur-2xl" />
    </div>
  );
}