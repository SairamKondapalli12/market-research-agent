import { useMemo, useState } from "react";
import Link from "next/link";
import { FileText, Plus, Search } from "lucide-react";
import Navbar from "@/components/common/Navbar";
import Sidebar from "@/components/common/Sidebar";
import ProtectedRoute from "@/components/auth/ProtectedRoute";
import PageHeader from "@/components/common/PageHeader";
import EmptyState from "@/components/common/EmptyState";
import Pagination from "@/components/common/Pagination";
import { useReports } from "@/hooks/useReports";
import { formatDateTime } from "@/utils/formatters";

const PAGE_SIZE = 10;

export default function ReportsPage() {
  const { reports, isLoading } = useReports();
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    if (!query.trim()) return reports;
    const q = query.toLowerCase();
    return reports.filter((r) => r.title.toLowerCase().includes(q));
  }, [reports, query]);

  const paged = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <ProtectedRoute>
      <Navbar />
      <div className="page-shell flex gap-6 py-8">
        <Sidebar />
        <main className="min-w-0 flex-1 space-y-6">
          <PageHeader
            title="Reports Library"
            subtitle="All your generated intelligence reports."
            actions={
              <Link href="/research/new" className="btn-primary">
                <Plus className="h-4 w-4" />
                New Research
              </Link>
            }
          />

          <div className="relative max-w-md">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-onyx-400" />
            <input
              className="input pl-10"
              placeholder="Search reports by title…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>

          <div className="card">
            {isLoading ? (
              <div className="space-y-3">
                {[0, 1, 2, 3].map((i) => (
                  <div key={i} className="skeleton h-14 w-full" />
                ))}
              </div>
            ) : !filtered.length ? (
              <EmptyState
                icon={FileText}
                title={query ? "No matching reports" : "No reports yet"}
                description={
                  query
                    ? "Try a different search term."
                    : "Run your first research to generate a report."
                }
                action={!query && { label: "Start Research", href: "/research/new" }}
              />
            ) : (
              <>
                <ul className="divide-y divide-onyx-100 dark:divide-onyx-800/60">
                  {paged.map((r) => (
                    <li
                      key={r.id}
                      className="group flex items-center justify-between gap-4 py-4 transition-colors hover:bg-onyx-50/60 dark:hover:bg-onyx-800/30"
                    >
                      <div className="flex min-w-0 items-start gap-4">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-50 text-primary-600 dark:bg-primary-950/50 dark:text-primary-400">
                          <FileText className="h-4 w-4" />
                        </div>
                        <div className="min-w-0">
                          <Link
                            href={`/reports/${r.id}`}
                            className="block truncate text-sm font-medium text-onyx-900 transition-colors hover:text-primary-600 dark:text-white"
                          >
                            {r.title}
                          </Link>
                          <p className="mt-0.5 text-xs text-onyx-500">
                            {formatDateTime(r.created_at)} · Confidence{" "}
                            {r.confidence_score ?? "—"}
                          </p>
                        </div>
                      </div>
                      <Link href={`/reports/${r.id}`} className="btn-secondary btn-sm shrink-0">
                        View
                      </Link>
                    </li>
                  ))}
                </ul>
                <Pagination
                  page={page}
                  pageSize={PAGE_SIZE}
                  total={filtered.length}
                  onChange={setPage}
                />
              </>
            )}
          </div>
        </main>
      </div>
    </ProtectedRoute>
  );
}