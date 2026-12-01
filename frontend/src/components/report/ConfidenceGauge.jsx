import { Gauge } from "lucide-react";

export default function ConfidenceGauge({ value = 0 }) {
  const safe = Math.max(0, Math.min(100, value || 0));
  const color =
    safe >= 80
      ? "from-success-400 to-success-600"
      : safe >= 60
      ? "from-warning-400 to-warning-600"
      : "from-danger-400 to-danger-600";

  return (
    <div className="card">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Gauge className="h-4 w-4 text-primary-600" />
          <p className="text-sm font-semibold text-onyx-900 dark:text-white">
            Confidence Score
          </p>
        </div>
        <span className="text-sm font-semibold text-onyx-900 dark:text-white">
          {safe}/100
        </span>
      </div>
      <div className="mt-3 h-2.5 overflow-hidden rounded-full bg-onyx-100 dark:bg-onyx-800">
        <div
          className={`h-full rounded-full bg-gradient-to-r ${color} transition-all duration-500`}
          style={{ width: `${safe}%` }}
        />
      </div>
    </div>
  );
}