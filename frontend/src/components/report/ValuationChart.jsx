import { TrendingUp } from "lucide-react";

export default function ValuationChart({ profile }) {
  const rounds = (profile?.funding_rounds || []).filter(
    (r) => typeof r.amount_usd_millions === "number"
  );
  if (!rounds.length) return null;

  const max = Math.max(...rounds.map((r) => r.amount_usd_millions));

  return (
    <div className="space-y-2">
      <div className="mb-2 flex items-center gap-2">
        <TrendingUp className="h-3.5 w-3.5 text-primary-600" />
        <p className="text-xs font-semibold uppercase tracking-wider text-onyx-500">
          Funding by Round
        </p>
      </div>
      {rounds.slice(0, 6).map((r, i) => {
        const pct = (r.amount_usd_millions / max) * 100;
        return (
          <div key={i}>
            <div className="flex items-center justify-between text-xs">
              <span className="text-onyx-600 dark:text-onyx-400">
                {r.round || "Undisclosed"}
              </span>
              <span className="font-medium text-onyx-900 dark:text-white">
                {r.amount}
              </span>
            </div>
            <div className="mt-1 h-2 overflow-hidden rounded-full bg-onyx-100 dark:bg-onyx-800">
              <div
                className="h-full rounded-full bg-gradient-to-r from-primary-400 to-primary-600"
                style={{ width: `${pct}%` }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}