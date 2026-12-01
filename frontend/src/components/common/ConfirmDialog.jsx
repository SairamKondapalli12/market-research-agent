import { AlertTriangle } from "lucide-react";

export default function ConfirmDialog({
  open,
  onClose,
  onConfirm,
  title = "Are you sure?",
  description,
  confirmLabel = "Confirm",
  danger = false,
}) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-onyx-950/60 p-4 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md animate-scale-in rounded-2xl border border-onyx-200 bg-white p-6 shadow-lift dark:border-onyx-800 dark:bg-onyx-900"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start gap-4">
          <div
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${
              danger
                ? "bg-danger-50 dark:bg-danger-500/10"
                : "bg-primary-50 dark:bg-primary-950/40"
            }`}
          >
            <AlertTriangle
              className={`h-5 w-5 ${
                danger ? "text-danger-600" : "text-primary-600"
              }`}
            />
          </div>
          <div className="min-w-0 flex-1">
            <h3 className="text-base font-semibold text-onyx-900 dark:text-white">
              {title}
            </h3>
            {description && (
              <p className="mt-1.5 text-sm text-onyx-500 dark:text-onyx-400">
                {description}
              </p>
            )}
          </div>
        </div>

        <div className="mt-6 flex justify-end gap-2">
          <button className="btn-secondary" onClick={onClose}>
            Cancel
          </button>
          <button
            className={danger ? "btn-danger" : "btn-primary"}
            onClick={() => {
              onConfirm?.();
              onClose?.();
            }}
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}