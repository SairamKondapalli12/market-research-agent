import { Calendar, Pause, Play, Trash2 } from "lucide-react";
import { scheduleService } from "@/services/scheduleService";
import { useNotifications } from "@/context/NotificationContext";
import EmptyState from "@/components/common/EmptyState";

const FREQ_BADGE = {
  daily: "badge-warning",
  weekly: "badge-primary",
  monthly: "badge-neutral",
};

export default function ScheduleTable({ items = [], onChanged }) {
  const { push } = useNotifications();

  const toggle = async (s) => {
    try {
      await scheduleService.update(s.id, { is_active: !s.is_active });
      onChanged?.();
    } catch {
      push("Failed to update schedule.", "error");
    }
  };

  const remove = async (id) => {
    try {
      await scheduleService.remove(id);
      push("Schedule removed.", "success");
      onChanged?.();
    } catch {
      push("Failed to remove schedule.", "error");
    }
  };

  if (!items.length) {
    return (
      <EmptyState
        icon={Calendar}
        title="No scheduled runs yet"
        description="Create one above to keep researching a company on a schedule."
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
            <th className="py-3 pr-4 font-medium">Runs</th>
            <th className="py-3 pr-4 font-medium">Next Run</th>
            <th className="py-3 pr-4 font-medium">Status</th>
            <th className="py-3"></th>
          </tr>
        </thead>
        <tbody className="divide-y divide-onyx-100 dark:divide-onyx-800/60">
          {items.map((s) => (
            <tr key={s.id} className="hover:bg-onyx-50/60 dark:hover:bg-onyx-800/30">
              <td className="py-3 pr-4 font-medium text-onyx-900 dark:text-white">
                {s.company_name}
              </td>
              <td className="py-3 pr-4">
                <span className={FREQ_BADGE[s.frequency] || "badge-neutral"}>
                  {s.frequency}
                </span>
              </td>
              <td className="py-3 pr-4 text-onyx-600 dark:text-onyx-300">
                {s.runs_completed}
              </td>
              <td className="py-3 pr-4 text-xs text-onyx-500">
                {s.next_run_at ? new Date(s.next_run_at).toLocaleString() : "—"}
              </td>
              <td className="py-3 pr-4">
                <button
                  onClick={() => toggle(s)}
                  className={s.is_active ? "badge-success" : "badge-neutral"}
                >
                  {s.is_active ? (
                    <>
                      <Play className="h-3 w-3" /> Active
                    </>
                  ) : (
                    <>
                      <Pause className="h-3 w-3" /> Paused
                    </>
                  )}
                </button>
              </td>
              <td className="py-3 text-right">
                <button
                  onClick={() => remove(s.id)}
                  className="inline-flex h-7 w-7 items-center justify-center rounded-md text-danger-600 hover:bg-danger-50 dark:hover:bg-danger-500/10"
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