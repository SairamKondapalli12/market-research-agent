import { Trash2 } from "lucide-react";
import { watchlistService } from "@/services/watchlistService";
import { useNotifications } from "@/context/NotificationContext";
import EmptyState from "@/components/common/EmptyState";
import { Star } from "lucide-react";

export default function WatchlistTable({ items = [], onChanged }) {
  const { push } = useNotifications();

  const remove = async (id) => {
    try {
      await watchlistService.remove(id);
      push("Removed from watchlist.", "success");
      onChanged?.();
    } catch {
      push("Failed to remove.", "error");
    }
  };

  const toggle = async (item) => {
    try {
      await watchlistService.update(item.id, { is_active: !item.is_active });
      onChanged?.();
    } catch {
      push("Failed to update.", "error");
    }
  };

  if (!items.length) {
    return (
      <EmptyState
        icon={Star}
        title="Your watchlist is empty"
        description="Add a company above to start monitoring it."
      />
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full text-sm">
        <thead>
          <tr className="border-b border-onyx-200 text-left text-[11px] uppercase tracking-wider text-onyx-500 dark:border-onyx-800">
            <th className="py-3 pr-4 font-medium">Company</th>
            <th className="py-3 pr-4 font-medium">Frequency</th>
            <th className="py-3 pr-4 font-medium">Status</th>
            <th className="py-3 pr-4 font-medium">Last Checked</th>
            <th className="py-3"></th>
          </tr>
        </thead>
        <tbody className="divide-y divide-onyx-100 dark:divide-onyx-800/60">
          {items.map((it) => (
            <tr key={it.id} className="hover:bg-onyx-50/60 dark:hover:bg-onyx-800/30">
              <td className="py-3 pr-4 font-medium text-onyx-900 dark:text-white">
                {it.company_name}
              </td>
              <td className="py-3 pr-4 capitalize text-onyx-600 dark:text-onyx-300">
                {it.monitoring_frequency}
              </td>
              <td className="py-3 pr-4">
                <button
                  onClick={() => toggle(it)}
                  className={it.is_active ? "badge-success" : "badge-neutral"}
                >
                  {it.is_active ? "Active" : "Paused"}
                </button>
              </td>
              <td className="py-3 pr-4 text-xs text-onyx-500">
                {it.last_checked || "Never"}
              </td>
              <td className="py-3 text-right">
                <button
                  onClick={() => remove(it.id)}
                  className="inline-flex h-7 w-7 items-center justify-center rounded-md text-danger-600 transition-colors hover:bg-danger-50 dark:hover:bg-danger-500/10"
                  aria-label="Remove"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}