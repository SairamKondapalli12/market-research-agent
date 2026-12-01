import useSWR from "swr";
import {
  Activity,
  BarChart3,
  FileText,
  Star,
  TrendingUp,
} from "lucide-react";
import Navbar from "@/components/common/Navbar";
import Sidebar from "@/components/common/Sidebar";
import ProtectedRoute from "@/components/auth/ProtectedRoute";
import PageHeader from "@/components/common/PageHeader";
import ActivityChart from "@/components/dashboard/ActivityChart";
import { researchService } from "@/services/researchService";
import { reportService } from "@/services/reportService";
import { watchlistService } from "@/services/watchlistService";

function StatCard({ icon: Icon, label, value, gradient }) {
  return (
    <div className="card group relative overflow-hidden">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-wider text-onyx-500">
            {label}
          </p>
          <p className="mt-2 text-3xl font-semibold tracking-tight text-onyx-950 dark:text-white">
            {value}
          </p>
        </div>
        <div className={`flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${gradient} shadow-glow-sm`}>
          <Icon className="h-4 w-4 text-white" strokeWidth={2.4} />
        </div>
      </div>
    </div>
  );
}

export default function AnalyticsPage() {
  const { data: requests } = useSWR("/research", () => researchService.list());
  const { data: reports } = useSWR("/reports", () => reportService.list());
  const { data: watchlist } = useSWR("/watchlist", () => watchlistService.list());

  const activity = (requests || []).reduce((acc, r) => {
    const date = new Date(r.created_at).toLocaleDateString(undefined, {
      month: "short",
      day: "numeric",
    });
    const found = acc.find((x) => x.date === date);
    if (found) found.count += 1;
    else acc.push({ date, count: 1 });
    return acc;
  }, []);

  const avgConfidence =
    reports?.length
      ? Math.round(
          reports.reduce((s, r) => s + (r.confidence_score || 0), 0) /
            reports.length
        )
      : 0;

  return (
    <ProtectedRoute>
      <Navbar />
      <div className="page-shell flex gap-6 py-8">
        <Sidebar />
        <main className="min-w-0 flex-1 space-y-6">
          <PageHeader
            title="Analytics"
            subtitle="Trends and usage across your workspace."
          />

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <StatCard
              icon={FileText}
              label="Total Reports"
              value={reports?.length || 0}
              gradient="from-primary-500 to-primary-700"
            />
            <StatCard
              icon={Activity}
              label="Research Runs"
              value={requests?.length || 0}
              gradient="from-amber-500 to-orange-600"
            />
            <StatCard
              icon={Star}
              label="Watchlist"
              value={watchlist?.length || 0}
              gradient="from-emerald-500 to-teal-600"
            />
            <StatCard
              icon={TrendingUp}
              label="Avg Confidence"
              value={avgConfidence}
              gradient="from-violet-500 to-purple-600"
            />
          </div>

          <section className="card">
            <div className="mb-5 flex items-center gap-2">
              <BarChart3 className="h-4 w-4 text-primary-600" />
              <h2 className="text-base font-semibold text-onyx-900 dark:text-white">
                Research Over Time
              </h2>
            </div>
            <ActivityChart data={activity} />
          </section>
        </main>
      </div>
    </ProtectedRoute>
  );
}