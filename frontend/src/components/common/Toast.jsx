import clsx from "clsx";
import { AlertCircle, CheckCircle2, Info, X } from "lucide-react";
import { useNotifications } from "@/context/NotificationContext";

const STYLES = {
  success: {
    wrapper:
      "border-success-500/20 bg-white dark:border-success-500/30 dark:bg-onyx-900",
    icon: "text-success-600",
    Icon: CheckCircle2,
  },
  error: {
    wrapper:
      "border-danger-500/20 bg-white dark:border-danger-500/30 dark:bg-onyx-900",
    icon: "text-danger-600",
    Icon: AlertCircle,
  },
  info: {
    wrapper:
      "border-primary-500/20 bg-white dark:border-primary-500/30 dark:bg-onyx-900",
    icon: "text-primary-600",
    Icon: Info,
  },
};

export default function Toast() {
  const { toasts, dismiss } = useNotifications();
  if (!toasts.length) return null;

  return (
    <div className="pointer-events-none fixed bottom-6 right-6 z-50 flex flex-col gap-3">
      {toasts.map((t) => {
        const style = STYLES[t.type] || STYLES.info;
        const { Icon } = style;
        return (
          <div
            key={t.id}
            className={clsx(
              "pointer-events-auto flex w-[340px] items-start gap-3 rounded-xl border px-4 py-3 shadow-lift animate-slide-up",
              style.wrapper
            )}
          >
            <Icon className={clsx("mt-0.5 h-5 w-5 shrink-0", style.icon)} />
            <p className="flex-1 text-sm text-onyx-700 dark:text-onyx-200">
              {t.message}
            </p>
            <button
              onClick={() => dismiss(t.id)}
              className="rounded p-1 text-onyx-400 transition-colors hover:bg-onyx-100 hover:text-onyx-700 dark:hover:bg-onyx-800"
              aria-label="Dismiss"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        );
      })}
    </div>
  );
}