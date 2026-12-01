import Link from "next/link";
import { Globe } from "lucide-react";

export default function CompetitorCard({ competitor }) {
  return (
    <Link
      href={`/competitors/${competitor.id}`}
      className="card-hover group block"
    >
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="truncate font-semibold text-onyx-900 transition-colors group-hover:text-primary-600 dark:text-white">
            {competitor.name}
          </p>
          {competitor.website && (
            <p className="mt-0.5 flex items-center gap-1 text-xs text-onyx-500">
              <Globe className="h-3 w-3" />
              {competitor.website}
            </p>
          )}
        </div>
        {competitor.is_direct && <span className="badge-primary shrink-0">Direct</span>}
      </div>
      {competitor.description && (
        <p className="mt-3 line-clamp-3 text-sm text-onyx-600 dark:text-onyx-400">
          {competitor.description}
        </p>
      )}
    </Link>
  );
}