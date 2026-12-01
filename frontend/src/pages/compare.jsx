import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  GitCompare,
  Minus,
  Plus,
  TrendingUp,
} from "lucide-react";
import Navbar from "@/components/common/Navbar";
import Sidebar from "@/components/common/Sidebar";
import ProtectedRoute from "@/components/auth/ProtectedRoute";
import PageHeader from "@/components/common/PageHeader";
import EmptyState from "@/components/common/EmptyState";
import { useReports } from "@/hooks/useReports";
import { useCompare } from "@/hooks/useCompare";
import { formatDateTime } from "@/utils/formatters";

const STATUS_BADGE = {
  positive: "badge-success",
  neutral: "badge-neutral",
  negative: "badge-danger",
};

export default function ComparePage() {
  const router = useRouter();
  const { reports, isLoading: loadingReports } = useReports();
  const [leftId, setLeftId] = useState(router.query.left || "");
  const [rightId, setRightId] = useState(router.query.right || "");

  // Sync URL when selection changes
  useEffect(() => {
    if (leftId && rightId) {
      router.replace(
        { pathname: "/compare", query: { left: leftId, right: rightId } },
        undefined,
        { shallow: true }
      );
    }
  }, [leftId, rightId, router]);

  const { comparison, isLoading: loadingCompare, error } = useCompare(leftId, rightId);

  const sortedReports = useMemo(() => {
    return [...reports].sort(
      (a, b) => new Date(b.created_at) - new Date(a.created_at)
    );
  }, [reports]);

  if (loadingReports) {
    return (
      <ProtectedRoute>
        <Navbar />
        <div className="page-shell flex gap-6 py-8">
          <Sidebar />
          <main className="min-w-0 flex-1">
            <div className="card">
              <div className="skeleton h-8 w-1/3" />
              <div className="mt-4 skeleton h-4 w-2/3" />
            </div>
          </main>
        </div>
      </ProtectedRoute>
    );
  }

  // Not enough reports
  if (reports.length < 2) {
    return (
      <ProtectedRoute>
        <Navbar />
        <div className="page-shell flex gap-6 py-8">
          <Sidebar />
          <main className="min-w-0 flex-1 space-y-6">
            <PageHeader
              title="Compare Reports"
              subtitle="Select two reports to see them side by side."
            />
            <div className="card">
              <EmptyState
                icon={GitCompare}
                title="Nothing to compare yet"
                description="Generate at least two reports for the same company to unlock comparison."
                action={{ label: "Start Research", href: "/research/new" }}
              />
            </div>
          </main>
        </div>
      </ProtectedRoute>
    );
  }

  return (
    <ProtectedRoute>
      <Navbar />
      <div className="page-shell flex gap-6 py-8">
        <Sidebar />
        <main className="min-w-0 flex-1 space-y-6">
          <PageHeader
            title="Compare Reports"
            subtitle="Select two reports to see them side by side."
          />

          {/* Selection row */}
          <div className="card">
            <div className="grid gap-4 sm:grid-cols-[1fr_auto_1fr]">
              <div>
                <label className="label">Left Report</label>
                <select
                  className="input"
                  value={leftId}
                  onChange={(e) => setLeftId(e.target.value)}
                >
                  <option value="">— Select a report —</option>
                  {sortedReports.map((r) => (
                    <option key={r.id} value={r.id}>
                      {r.title} · {formatDateTime(r.created_at)}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex items-end justify-center pb-2">
                <GitCompare className="h-5 w-5 text-primary-600" />
              </div>

              <div>
                <label className="label">Right Report</label>
                <select
                  className="input"
                  value={rightId}
                  onChange={(e) => setRightId(e.target.value)}
                >
                  <option value="">— Select a report —</option>
                  {sortedReports.map((r) => (
                    <option key={r.id} value={r.id}>
                      {r.title} · {formatDateTime(r.created_at)}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {leftId === rightId && leftId !== "" && (
              <p className="mt-3 text-xs text-warning-600 dark:text-warning-500">
                Please pick two different reports.
              </p>
            )}
          </div>

          {/* Comparison body */}
          {!leftId || !rightId || leftId === rightId ? (
            <div className="card">
              <EmptyState
                icon={GitCompare}
                title="Select two reports"
                description="Pick one report on each side to see a comparison."
              />
            </div>
          ) : loadingCompare ? (
            <div className="card">
              <div className="skeleton h-6 w-1/3" />
              <div className="mt-4 skeleton h-4 w-2/3" />
              <div className="mt-8 skeleton h-40 w-full" />
            </div>
          ) : error ? (
            <div className="card text-center">
              <p className="text-sm text-danger-600">
                Failed to load comparison. Please try different reports.
              </p>
            </div>
          ) : comparison ? (
            <ComparisonView comparison={comparison} />
          ) : null}
        </main>
      </div>
    </ProtectedRoute>
  );
}

function ComparisonView({ comparison }) {
  const { left, right } = comparison;

  return (
    <div className="space-y-6">
      {/* Headers side by side */}
      <div className="grid gap-4 lg:grid-cols-2">
        <ReportHeader report={left} side="Left" />
        <ReportHeader report={right} side="Right" />
      </div>

      {/* Competitors diff */}
      <div className="card">
        <header className="card-section-title">
          <GitCompare className="h-4 w-4 text-primary-600" />
          <span>Competitor Diff</span>
        </header>

        <div className="grid gap-4 lg:grid-cols-3">
          <DiffColumn
            title="Added"
            icon={Plus}
            accent="success"
            items={comparison.added_competitors}
          />
          <DiffColumn
            title="Removed"
            icon={Minus}
            accent="danger"
            items={comparison.removed_competitors}
          />
          <DiffColumn
            title="Common"
            icon={Check}
            accent="neutral"
            items={comparison.common_competitors}
          />
        </div>
      </div>

      {/* Recommendations diff */}
      {(comparison.new_recommendations.length > 0 ||
        comparison.dropped_recommendations.length > 0 ||
        comparison.common_recommendations.length > 0) && (
        <div className="card">
          <header className="card-section-title">
            <TrendingUp className="h-4 w-4 text-primary-600" />
            <span>Recommendations Diff</span>
          </header>

          <div className="grid gap-4 lg:grid-cols-3">
            <DiffColumn
              title="New in Right"
              icon={Plus}
              accent="success"
              items={comparison.new_recommendations}
            />
            <DiffColumn
              title="Dropped"
              icon={Minus}
              accent="danger"
              items={comparison.dropped_recommendations}
            />
            <DiffColumn
              title="Unchanged"
              icon={Check}
              accent="neutral"
              items={comparison.common_recommendations}
            />
          </div>
        </div>
      )}

      {/* Sentiment / Financial comparison */}
      {(left.sentiment || right.sentiment || left.financials || right.financials) && (
        <div className="card">
          <header className="card-section-title">
            <span>Metrics Comparison</span>
          </header>

          <div className="grid gap-4 lg:grid-cols-2">
            <MetricColumn title="Left" report={left} />
            <MetricColumn title="Right" report={right} />
          </div>
        </div>
      )}
    </div>
  );
}

function ReportHeader({ report, side }) {
  return (
    <div className="card">
      <p className="text-[10px] font-semibold uppercase tracking-widest text-primary-600">
        {side}
      </p>
      <Link
        href={`/reports/${report.id}`}
        className="mt-1 block text-base font-semibold text-onyx-900 hover:text-primary-600 dark:text-white"
      >
        {report.title}
      </Link>
      <p className="mt-1 text-xs text-onyx-500">
        {formatDateTime(report.created_at)} · Confidence {report.confidence_score ?? "—"}/100
      </p>
      {report.executive_summary && (
        <p className="mt-3 line-clamp-4 text-sm text-onyx-600 dark:text-onyx-400">
          {report.executive_summary}
        </p>
      )}
    </div>
  );
}

function DiffColumn({ title, icon: Icon, accent, items = [] }) {
  const colors = {
    success: "bg-success-50 text-success-600 dark:bg-success-500/10",
    danger: "bg-danger-50 text-danger-600 dark:bg-danger-500/10",
    neutral: "bg-onyx-100 text-onyx-500 dark:bg-onyx-800",
  };
  const color = colors[accent] || colors.neutral;

  return (
    <div className="rounded-xl border border-onyx-200/70 p-4 dark:border-onyx-800">
      <header className="mb-3 flex items-center gap-2">
        <span
          className={`flex h-6 w-6 items-center justify-center rounded-md ${color}`}
        >
          <Icon className="h-3 w-3" />
        </span>
        <p className="text-sm font-semibold text-onyx-900 dark:text-white">
          {title}
        </p>
        <span className="badge-neutral ml-auto">{items.length}</span>
      </header>
      {items.length === 0 ? (
        <p className="text-xs text-onyx-400">None</p>
      ) : (
        <ul className="space-y-1">
          {items.map((item, i) => (
            <li
              key={i}
              className="text-xs leading-relaxed text-onyx-700 dark:text-onyx-300"
            >
              • {item}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function MetricColumn({ title, report }) {
  return (
    <div className="rounded-xl border border-onyx-200/70 p-4 dark:border-onyx-800">
      <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-onyx-500">
        {title}
      </p>

      {report.sentiment && Object.keys(report.sentiment).length > 0 && (
        <div className="mb-4">
          <p className="mb-2 text-xs font-semibold text-onyx-700 dark:text-onyx-300">
            Sentiment
          </p>
          <ul className="space-y-1">
            {Object.entries(report.sentiment).map(([company, data]) => (
              <li
                key={company}
                className="flex items-center justify-between text-xs"
              >
                <span className="text-onyx-700 dark:text-onyx-300">
                  {company}
                </span>
                <span className={STATUS_BADGE[data.label] || "badge-neutral"}>
                  {data.score >= 0 ? "+" : ""}
                  {data.score.toFixed(2)}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {report.financials && Object.keys(report.financials).length > 0 && (
        <div>
          <p className="mb-2 text-xs font-semibold text-onyx-700 dark:text-onyx-300">
            Financials
          </p>
          <ul className="space-y-1">
            {Object.entries(report.financials).map(([company, data]) => (
              <li
                key={company}
                className="flex items-center justify-between text-xs"
              >
                <span className="text-onyx-700 dark:text-onyx-300">
                  {company}
                </span>
                <span className="text-onyx-500">
                  {data.total_raised || "—"}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {!report.sentiment && !report.financials && (
        <p className="text-xs text-onyx-400">
          No sentiment or financial data available for this report.
        </p>
      )}
    </div>
  );
}