import Link from "next/link";
import { ArrowUpRight, FileSearch } from "lucide-react";
import EmptyState from "@/components/common/EmptyState";
import { formatDateTime } from "@/utils/formatters";
import { STATUS_LABELS } from "@/utils/constants";

const STATUS_STYLES = {
  pending: "badge-neutral",
  processing: "badge-primary",
  completed: "badge-success",
  failed: "badge-danger",
  cancelled: "badge-warning",
};

export default function RecentResearchTable({ requests = [] }) {
  if (!requests.length) {
    return (
      <EmptyState
        icon={FileSearch}
        title="No research yet"
        description="Start your first run to see it appear here."
        action={{ label: "Start Research", href: "/research/new" }}
      />
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full text-sm">
        <thead>
          <tr className="border-b border-onyx-200 text-left text-[11px] uppercase tracking-wider text-onyx-500 dark:border-onyx-800">
            <th className="py-3 pr-4 font-medium">Company</th>
            <th className="py-3 pr-4 font-medium">Status</th>
            <th className="py-3 pr-4 font-medium">Progress</th>
            <th className="py-3 pr-4 font-medium">Created</th>
            <th className="py-3 text-right font-medium"></th>
          </tr>
        </thead>
        <tbody className="divide-y divide-onyx-100 dark:divide-onyx-800/60">
          {requests.map((r) => (
            <tr key={r.id} className="transition-colors hover:bg-onyx-50/60 dark:hover:bg-onyx-800/30">
              <td className="py-3 pr-4">
                <span className="font-medium text-onyx-900 dark:text-white">
                  {r.company_name}
                </span>
                {r.industry && (
                  <span className="ml-2 text-xs text-onyx-500">
                    · {r.industry}
                  </span>
                )}
              </td>
              <td className="py-3 pr-4">
                <span className={STATUS_STYLES[r.status] || "badge-neutral"}>
                  {STATUS_LABELS[r.status] || r.status}
                </span>
              </td>
              <td className="py-3 pr-4">
                <div className="flex items-center gap-2">
                  <div className="h-1.5 w-20 overflow-hidden rounded-full bg-onyx-100 dark:bg-onyx-800">
                    <div
                      className="h-full rounded-full bg-primary-500 transition-all"
                      style={{ width: `${r.progress}%` }}
                    />
                  </div>
                  <span className="text-xs text-onyx-500">{r.progress}%</span>
                </div>
              </td>
              <td className="py-3 pr-4 text-xs text-onyx-500">
                {formatDateTime(r.created_at)}
              </td>
              <td className="py-3 text-right">
                <Link
                  href={`/research/${r.id}/progress`}
                  className="inline-flex items-center gap-1 text-xs font-medium text-primary-600 hover:text-primary-700 dark:text-primary-400"
                >
                  View
                  <ArrowUpRight className="h-3 w-3" />
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}