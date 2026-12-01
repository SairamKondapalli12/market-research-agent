import { EVENT_TYPE_LABELS } from "@/utils/constants";
import { formatDateTime, significanceLabel } from "@/utils/formatters";
import SignificanceBadge from "./SignificanceBadge";

export default function EventCard({ event }) {
  return (
    <div className="card-hover">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span className="badge-primary">
              {EVENT_TYPE_LABELS[event.event_type] || event.event_type}
            </span>
            <span className="text-xs font-medium text-onyx-700 dark:text-onyx-300">
              {event.company}
            </span>
          </div>
          <h3 className="mt-2 text-base font-semibold text-onyx-900 dark:text-white">
            {event.title || "Untitled event"}
          </h3>
        </div>
        <SignificanceBadge score={event.significance} />
      </div>
      {event.description && (
        <p className="mt-3 text-sm leading-relaxed text-onyx-700 dark:text-onyx-300">
          {event.description}
        </p>
      )}
      <div className="mt-3 flex items-center justify-between text-xs text-onyx-500">
        <span>{formatDateTime(event.event_date || event.created_at)}</span>
        {event.source_url && (
          <a
            className="font-medium text-primary-600 hover:text-primary-700 dark:text-primary-400"
            href={event.source_url}
            target="_blank"
            rel="noreferrer"
          >
            View source
          </a>
        )}
      </div>
    </div>
  );
}