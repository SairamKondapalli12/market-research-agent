import Link from "next/link";
import { ChevronRight } from "lucide-react";

export default function Breadcrumbs({ items = [] }) {
  return (
    <nav className="flex items-center gap-1.5 text-xs text-onyx-500 dark:text-onyx-400">
      {items.map((item, i) => {
        const last = i === items.length - 1;
        return (
          <span key={i} className="flex items-center gap-1.5">
            {i > 0 && <ChevronRight className="h-3 w-3 text-onyx-300 dark:text-onyx-700" />}
            {last || !item.href ? (
              <span className="font-medium text-onyx-700 dark:text-onyx-200">
                {item.label}
              </span>
            ) : (
              <Link
                href={item.href}
                className="transition-colors hover:text-primary-600 dark:hover:text-primary-400"
              >
                {item.label}
              </Link>
            )}
          </span>
        );
      })}
    </nav>
  );
}