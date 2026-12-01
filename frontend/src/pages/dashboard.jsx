import useSWR from "swr";
import {
  Activity,
  ArrowUpRight,
  BarChart3,
  Clock,
  FileText,
  Plus,
  Star,
  TrendingUp,
  Zap,
} from "lucide-react";
import Link from "next/link";
import Navbar from "@/components/common/Navbar";
import Sidebar from "@/components/common/Sidebar";
import Footer from "@/components/common/Footer";
import ProtectedRoute from "@/components/auth/ProtectedRoute";
import PageHeader from "@/components/common/PageHeader";
import EmptyState from "@/components/common/EmptyState";
import { researchService } from "@/services/researchService";
import { reportService } from "@/services/reportService";
import { watchlistService } from "@/services/watchlistService";
import { feedService } from "@/services/feedService";
import { formatDateTime } from "@/utils/formatters";
import { STATUS_LABELS } from "@/utils/constants";

const STATUS_BADGE = {
  pending: "badge-neutral",
  processing: "badge-primary",
  completed: "badge-success",
  failed: "badge-danger",
  cancelled: "badge-warning",
};

function StatCard({ icon: Icon, label, value, delta, gradient }) {
  return (
    <div className="card group relative overflow-hidden">
      <div className="flex items-start justify-between">
        <div className="min-w-0">
          <p className="text-[11px] font-medium uppercase tracking-wider text-onyx-500">
            {label}
          </p>
          <p className="mt-2 text-3xl font-semibold tracking-tight text-onyx-950 dark:text-white">
            {value}
          </p>
          {delta != null && (
            <p className={`mt-1.5 flex items-center gap-1 text-xs font-medium ${
              delta >= 0 ? "text-success-600" : "text-danger-600"
            }`}>
              <TrendingUp className="h-3 w-3" />
              {Math.abs(delta)}% this week
            </p>
          )}
        </div>
        <div className={`flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${gradient} shadow-glow-sm transition-transform group-hover:scale-105`}>
          <Icon className="h-5 w-5 text-white" strokeWidth={2.4} />
        </div>
      </div>
      <div className="pointer-events-none absolute -bottom-8 -right-8 h-24 w-24 rounded-full bg-gradient-to-br from-primary-100/40 to-transparent blur-2xl" />
    </div>
  );
}

export default function DashboardPage() {
  const { data: requests, isLoading } = useSWR("/research", () => researchService.list());
  const { data: reports } = useSWR("/reports", () => reportService.list());
  const { data: watchlist } = useSWR("/watchlist", () => watchlistService.list());
  const { data: feed } = useSWR("/feed?min_significance=6", () =>
    feedService.list({ min_significance: 6, limit: 50 })
  );

  const stats = {
    totalReports: reports?.length || 0,
    activeResearch: (requests || []).filter(
      (r) => r.status === "processing" || r.status === "pending"
    ).length,
    watchlistItems: watchlist?.length || 0,
    significantEvents: feed?.length || 0,
  };

  const recent = (requests || []).slice(0, 5);

  return (
    <ProtectedRoute>
      <Navbar />
      <div className="page-shell flex gap-6 py-8">
        <Sidebar />
        <main className="min-w-0 flex-1 space-y-8">
          <PageHeader
            title="Dashboard"
            subtitle="Your research activity, at a glance."
            actions={
              <Link href="/research/new" className="btn-primary">
                <Plus className="h-4 w-4" />
                New Research
              </Link>
            }
          />

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <StatCard
              icon={FileText}
              label="Total Reports"
              value={stats.totalReports}
              gradient="from-primary-500 to-primary-700"
            />
            <StatCard
              icon={Activity}
              label="Active Research"
              value={stats.activeResearch}
              gradient="from-amber-500 to-orange-600"
            />
            <StatCard
              icon={Star}
              label="Watchlist"
              value={stats.watchlistItems}
              gradient="from-emerald-500 to-teal-600"
            />
            <StatCard
              icon={Zap}
              label="Significant Events"
              value={stats.significantEvents}
              gradient="from-rose-500 to-pink-600"
            />
          </div>

          <section className="card">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <h2 className="text-base font-semibold text-onyx-900 dark:text-white">
                  Recent Research
                </h2>
                <p className="text-xs text-onyx-500 dark:text-onyx-400">
                  Your latest five runs
                </p>
              </div>
              <Link
                href="/reports"
                className="inline-flex items-center gap-1 text-xs font-medium text-primary-600 hover:text-primary-700 dark:text-primary-400"
              >
                View all
                <ArrowUpRight className="h-3 w-3" />
              </Link>
            </div>

            {isLoading ? (
              <div className="space-y-3">
                {[0, 1, 2].map((i) => (
                  <div key={i} className="skeleton h-12 w-full" />
                ))}
              </div>
            ) : !recent.length ? (
              <EmptyState
                icon={FileText}
                title="No research yet"
                description="Start your first run to see it here."
                action={{ label: "Start Research", href: "/research/new" }}
              />
            ) : (
              <div className="overflow-x-auto">
                <table className="min-w-full text-sm">
                  <thead>
                    <tr className="border-b border-onyx-200 text-left text-[11px] uppercase tracking-wider text-onyx-500 dark:border-onyx-800">
                      <th className="py-3 pr-4 font-medium">Company</th>
                      <th className="py-3 pr-4 font-medium">Status</th>
                      <th className="py-3 pr-4 font-medium">Progress</th>
                      <th className="py-3 pr-4 font-medium">Created</th>
                      <th className="py-3 text-right font-medium"></th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-onyx-100 dark:divide-onyx-800/60">
                    {recent.map((r) => (
                      <tr
                        key={r.id}
                        className="transition-colors hover:bg-onyx-50/60 dark:hover:bg-onyx-800/30"
                      >
                        <td className="py-3 pr-4">
                          <span className="font-medium text-onyx-900 dark:text-white">
                            {r.company_name}
                          </span>
                          {r.industry && (
                            <span className="ml-2 text-xs text-onyx-500">
                              · {r.industry}
                            </span>
                          )}
                        </td>
                        <td className="py-3 pr-4">
                          <span className={STATUS_BADGE[r.status] || "badge-neutral"}>
                            {STATUS_LABELS[r.status] || r.status}
                          </span>
                        </td>
                        <td className="py-3 pr-4">
                          <div className="flex items-center gap-2">
                            <div className="h-1.5 w-24 overflow-hidden rounded-full bg-onyx-100 dark:bg-onyx-800">
                              <div
                                className="h-full rounded-full bg-primary-500 transition-all"
                                style={{ width: `${r.progress}%` }}
                              />
                            </div>
                            <span className="text-xs text-onyx-500">{r.progress}%</span>
                          </div>
                        </td>
                        <td className="py-3 pr-4 text-xs text-onyx-500">
                          {formatDateTime(r.created_at)}
                        </td>
                        <td className="py-3 text-right">
                          <Link
                            href={`/research/${r.id}/progress`}
                            className="inline-flex items-center gap-1 text-xs font-medium text-primary-600 hover:text-primary-700 dark:text-primary-400"
                          >
                            View
                            <ArrowUpRight className="h-3 w-3" />
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>

          <div className="grid gap-4 lg:grid-cols-3">
            {[
              { href: "/analytics", icon: BarChart3, label: "Analytics", desc: "See trends over time" },
              { href: "/feed", icon: Zap, label: "Intelligence Feed", desc: "Browse detected events" },
              { href: "/watchlist", icon: Star, label: "Watchlist", desc: "Monitor competitors" },
            ].map((c) => (
              <Link
                key={c.href}
                href={c.href}
                className="card-hover group flex items-start gap-4"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-50 text-primary-600 transition-transform group-hover:scale-105 dark:bg-primary-950/50 dark:text-primary-400">
                  <c.icon className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-onyx-900 dark:text-white">
                    {c.label}
                  </p>
                  <p className="mt-0.5 text-xs text-onyx-500 dark:text-onyx-400">
                    {c.desc}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </main>
      </div>
      <Footer />
    </ProtectedRoute>
  );
}