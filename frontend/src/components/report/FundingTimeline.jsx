import { Circle } from "lucide-react";

export default function FundingTimeline({ rounds = [] }) {
  if (!rounds.length) return null;
  return (
    <ol className="relative space-y-4 border-l border-onyx-200 pl-6 dark:border-onyx-800">
      {rounds.map((r, i) => (
        <li key={i} className="relative">
          <span className="absolute -left-[31px] flex h-6 w-6 items-center justify-center rounded-full bg-primary-100 text-primary-700 ring-4 ring-white dark:bg-primary-950/50 dark:text-primary-300 dark:ring-onyx-900">
            <Circle className="h-2 w-2 fill-current" />
          </span>
          <div className="flex flex-wrap items-center gap-2">
            <p className="text-sm font-semibold text-onyx-900 dark:text-white">
              {r.round || "Undisclosed round"}
            </p>
            {r.amount && (
              <span className="badge-primary">{r.amount}</span>
            )}
            {r.date && (
              <span className="text-xs text-onyx-500">{r.date}</span>
            )}
          </div>
          {r.lead_investor && (
            <p className="mt-1 text-xs text-onyx-500 dark:text-onyx-400">
              Led by {r.lead_investor}
            </p>
          )}
          {r.source_url && (
            <a
              href={r.source_url}
              target="_blank"
              rel="noreferrer"
              className="mt-1 inline-block text-xs text-primary-600 hover:text-primary-700 dark:text-primary-400"
            >
              View source
            </a>
          )}
        </li>
      ))}
    </ol>
  );
}