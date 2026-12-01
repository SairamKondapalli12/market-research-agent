import Link from "next/link";
import { ArrowLeft, GitCompare, TrendingUp, Users, Lightbulb } from "lucide-react";
import DiffSection from "./DiffSection";
import SignificanceBadge from "../feed/SignificanceBadge";

export default function DiffViewer({ diff }) {
  if (!diff) return null;

  const payload = diff.payload || {};

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <Link
            href={`/reports/${diff.current_report_id}`}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-onyx-500 hover:text-primary-600"
          >
            <ArrowLeft className="h-3 w-3" />
            Back to report
          </Link>
          <h1 className="mt-2 text-2xl font-semibold tracking-tight text-onyx-950 dark:text-white">
            Change Summary: {diff.company_name}
          </h1>
          <p className="mt-1 text-sm text-onyx-500 dark:text-onyx-400">
            Compared against the previous report
          </p>
        </div>
        <SignificanceBadge score={Math.round(diff.significance / 10)} />
      </div>

      <section className="card">
        <header className="card-section-title">
          <GitCompare className="h-4 w-4 text-primary-600" />
          <span>Summary</span>
        </header>
        <p className="text-sm leading-relaxed text-onyx-700 dark:text-onyx-300">
          {diff.summary}
        </p>
      </section>

      <div className="grid gap-4 lg:grid-cols-2">
        <DiffSection
          title="New Competitors"
          items={payload.added_competitors || []}
          icon={Users}
          accent="primary"
        />
        <DiffSection
          title="Dropped Competitors"
          items={payload.removed_competitors || []}
          icon={Users}
          accent="warning"
        />
        <DiffSection
          title="New Recommendations"
          items={payload.new_recommendations || []}
          icon={Lightbulb}
          accent="success"
        />
        <DiffSection
          title="New Trends"
          items={payload.trend_changes || []}
          icon={TrendingUp}
          accent="primary"
        />
      </div>

      {payload.new_events && payload.new_events.length > 0 && (
        <section className="card">
          <header className="card-section-title">
            <span>New Intelligence Events</span>
            <span className="badge-neutral ml-auto">{payload.new_events.length}</span>
          </header>
          <ul className="space-y-2">
            {payload.new_events.map((e, i) => (
              <li
                key={i}
                className="flex items-start gap-3 rounded-lg border border-onyx-200/70 p-3 dark:border-onyx-800"
              >
                <span className="badge-primary shrink-0">{e.event_type}</span>
                <div className="min-w-0 flex-1">
                  <p className="text-sm text-onyx-800 dark:text-onyx-200">{e.title}</p>
                  <p className="text-xs text-onyx-500">{e.company}</p>
                </div>
                <span className="text-xs font-semibold text-onyx-500">
                  {e.significance}/10
                </span>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}