import { ArrowRight, Plus, TrendingUp } from "lucide-react";
import SignificanceBadge from "../feed/SignificanceBadge";

export default function DiffSection({ title, items = [], renderItem, icon: Icon = Plus, accent = "primary" }) {
  if (!items.length) return null;

  const accents = {
    primary: "bg-primary-50 text-primary-600 dark:bg-primary-950/50 dark:text-primary-400",
    success: "bg-success-50 text-success-600 dark:bg-success-500/10 dark:text-success-500",
    warning: "bg-warning-50 text-warning-600 dark:bg-warning-500/10 dark:text-warning-500",
  };

  return (
    <section className="rounded-xl border border-onyx-200 p-4 dark:border-onyx-800">
      <header className="mb-3 flex items-center gap-2">
        <span className={`flex h-7 w-7 items-center justify-center rounded-lg ${accents[accent]}`}>
          <Icon className="h-3.5 w-3.5" />
        </span>
        <h3 className="text-sm font-semibold text-onyx-900 dark:text-white">{title}</h3>
        <span className="badge-neutral ml-auto">{items.length}</span>
      </header>
      <ul className="space-y-2">
        {items.map((item, i) => (
          <li key={i} className="text-sm text-onyx-700 dark:text-onyx-300">
            {renderItem ? renderItem(item) : item}
          </li>
        ))}
      </ul>
    </section>
  );
}