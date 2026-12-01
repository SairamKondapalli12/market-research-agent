import { FileText, LayoutGrid } from "lucide-react";

export default function OnePagerToggle({ mode, onChange }) {
  return (
    <div className="inline-flex rounded-lg border border-onyx-200 bg-white p-1 dark:border-onyx-800 dark:bg-onyx-900">
      <button
        type="button"
        onClick={() => onChange("full")}
        className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-all ${
          mode === "full"
            ? "bg-primary-600 text-white shadow-xs"
            : "text-onyx-600 hover:text-onyx-900 dark:text-onyx-400"
        }`}
      >
        <LayoutGrid className="h-3.5 w-3.5" />
        Full Report
      </button>
      <button
        type="button"
        onClick={() => onChange("onepager")}
        className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-all ${
          mode === "onepager"
            ? "bg-primary-600 text-white shadow-xs"
            : "text-onyx-600 hover:text-onyx-900 dark:text-onyx-400"
        }`}
      >
        <FileText className="h-3.5 w-3.5" />
        60-Second
      </button>
    </div>
  );
}