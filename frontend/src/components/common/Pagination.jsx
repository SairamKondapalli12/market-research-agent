import { ChevronLeft, ChevronRight } from "lucide-react";

export default function Pagination({ page, pageSize, total, onChange }) {
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const from = total === 0 ? 0 : (page - 1) * pageSize + 1;
  const to = Math.min(total, page * pageSize);

  return (
    <div className="flex items-center justify-between border-t border-onyx-200 pt-4 dark:border-onyx-800">
      <p className="text-xs text-onyx-500 dark:text-onyx-400">
        Showing <span className="font-medium text-onyx-900 dark:text-white">{from}</span>–
        <span className="font-medium text-onyx-900 dark:text-white">{to}</span> of{" "}
        <span className="font-medium text-onyx-900 dark:text-white">{total}</span>
      </p>
      <div className="flex items-center gap-1">
        <button
          className="btn-secondary btn-sm"
          disabled={page <= 1}
          onClick={() => onChange(page - 1)}
          aria-label="Previous page"
        >
          <ChevronLeft className="h-3.5 w-3.5" />
        </button>
        <span className="px-3 text-xs font-medium text-onyx-700 dark:text-onyx-300">
          {page} / {totalPages}
        </span>
        <button
          className="btn-secondary btn-sm"
          disabled={page >= totalPages}
          onClick={() => onChange(page + 1)}
          aria-label="Next page"
        >
          <ChevronRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}