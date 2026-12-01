import {
  Activity,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Database,
  RefreshCw,
  Server,
  Users,
  Zap,
} from "lucide-react";
import Navbar from "@/components/common/Navbar";
import Sidebar from "@/components/common/Sidebar";
import AdminSidebar from "@/components/admin/AdminSidebar";
import ProtectedRoute from "@/components/auth/ProtectedRoute";
import PageHeader from "@/components/common/PageHeader";
import { useAdminOverview, useAdminSystemHealth } from "@/hooks/useAdminStats";

function StatCard({ icon: Icon, label, value, sublabel, accent = "primary", loading }) {
  const accents = {
    primary: "from-primary-500 to-primary-700",
    success: "from-success-500 to-success-700",
    warning: "from-warning-500 to-warning-700",
    danger: "from-danger-500 to-danger-700",
  };
  const gradient = accents[accent] || accents.primary;

  return (
    <div className="card group relative overflow-hidden">
      <div className="flex items-start justify-between">
        <div className="min-w-0">
          <p className="text-[11px] font-medium uppercase tracking-wider text-onyx-500">
            {label}
          </p>
          {loading ? (
            <div className="mt-3 skeleton h-8 w-20" />
          ) : (
            <p className="mt-2 text-3xl font-semibold tracking-tight text-onyx-950 dark:text-white">
              {value}
            </p>
          )}
          {sublabel && (
            <p className="mt-1 text-xs text-onyx-500 dark:text-onyx-400">
              {sublabel}
            </p>
          )}
        </div>
        <div
          className={`flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${gradient} shadow-glow-sm transition-transform group-hover:scale-105`}
        >
          <Icon className="h-5 w-5 text-white" strokeWidth={2.4} />
        </div>
      </div>
    </div>
  );
}

function ServiceRow({ icon: Icon, label, status, detail }) {
  const isOk =
    status === "connected" ||
    status === "operational" ||
    status === "healthy";
  const isWarning = status === "degraded";

  const badge = isOk
    ? { cls: "badge-success", label: "Operational", Icon: CheckCircle2 }
    : isWarning
    ? { cls: "badge-warning", label: "Degraded", Icon: AlertTriangle }
    : { cls: "badge-danger", label: "Down", Icon: AlertTriangle };

  const BIcon = badge.Icon;

  return (
    <div className="flex items-center justify-between rounded-xl border border-onyx-200 p-4 dark:border-onyx-800">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-50 text-primary-600 dark:bg-primary-950/50 dark:text-primary-400">
          <Icon className="h-4 w-4" strokeWidth={2.2} />
        </div>
        <div>
          <p className="text-sm font-semibold text-onyx-900 dark:text-white">
            {label}
          </p>
          <p className="text-xs text-onyx-500 dark:text-onyx-400">{detail}</p>
        </div>
      </div>
      <span className={badge.cls}>
        <BIcon className="h-3 w-3" />
        {badge.label}
      </span>
    </div>
  );
}

export default function AdminOverviewPage() {
  const { overview, isLoading: loadingOverview, refresh: refreshOverview } =
    useAdminOverview();
  const { health, isLoading: loadingHealth, refresh: refreshHealth } =
    useAdminSystemHealth();

  const handleRefresh = () => {
    refreshOverview();
    refreshHealth();
  };

  const latency = overview?.api_latency_ms ?? 0;
  const latencyAccent =
    latency < 200 ? "success" : latency < 500 ? "warning" : "danger";

  return (
    <ProtectedRoute adminOnly>
      <Navbar />
      <div className="page-shell flex gap-6 py-8">
        <AdminSidebar />
        <main className="min-w-0 flex-1 space-y-6">
          <PageHeader
            title="Admin Overview"
            subtitle="System-wide metrics and health."
            actions={
              <button
                className="btn-secondary"
                onClick={handleRefresh}
                disabled={loadingOverview || loadingHealth}
              >
                <RefreshCw
                  className={`h-4 w-4 ${
                    loadingOverview || loadingHealth ? "animate-spin" : ""
                  }`}
                />
                Refresh
              </button>
            }
          />

          {/* Top stat cards */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <StatCard
              icon={Users}
              label="Total Users"
              value={overview?.total_users ?? "—"}
              sublabel="Registered accounts"
              accent="primary"
              loading={loadingOverview}
            />
            <StatCard
              icon={Activity}
              label="Active Sessions"
              value={overview?.active_sessions ?? "—"}
              sublabel="Currently active users"
              accent="success"
              loading={loadingOverview}
            />
            <StatCard
              icon={Clock}
              label="Queue Depth"
              value={overview?.queue_depth ?? 0}
              sublabel="Pending background jobs"
              accent="warning"
              loading={loadingOverview}
            />
            <StatCard
              icon={Zap}
              label="API Latency"
              value={overview ? `${overview.api_latency_ms} ms` : "—"}
              sublabel="Database round-trip"
              accent={latencyAccent}
              loading={loadingOverview}
            />
          </div>

          {/* Service health */}
          <section className="card">
            <header className="card-section-title">
              <Server className="h-4 w-4 text-primary-600" />
              <span>Service Health</span>
            </header>

            {loadingHealth ? (
              <div className="space-y-3">
                {[0, 1, 2, 3].map((i) => (
                  <div key={i} className="skeleton h-16 w-full rounded-xl" />
                ))}
              </div>
            ) : (
              <div className="grid gap-3 lg:grid-cols-2">
                <ServiceRow
                  icon={Database}
                  label="PostgreSQL"
                  status={health?.database || "unknown"}
                  detail="Primary datastore"
                />
                <ServiceRow
                  icon={Server}
                  label="Redis Queue"
                  status={health?.redis || "unknown"}
                  detail="Background tasks"
                />
                <ServiceRow
                  icon={Activity}
                  label="Agent Pipeline"
                  status={health?.pipeline || "unknown"}
                  detail="Research workers"
                />
                <ServiceRow
                  icon={Zap}
                  label="API Gateway"
                  status={health?.api || "unknown"}
                  detail="FastAPI endpoints"
                />
              </div>
            )}
          </section>

          {/* Storage */}
          {health && (
            <section className="card">
              <header className="card-section-title">
                <span>Storage Usage</span>
                <span className="ml-auto text-xs font-medium text-onyx-500">
                  {health.storage_used} / {health.storage_total}
                </span>
              </header>
              <div className="h-3 overflow-hidden rounded-full bg-onyx-100 dark:bg-onyx-800">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-primary-400 to-primary-600 transition-all duration-500"
                  style={{ width: `${health.storage_percent || 0}%` }}
                />
              </div>
              <p className="mt-2 text-xs text-onyx-500 dark:text-onyx-400">
                {health.storage_percent || 0}% used on the application server
              </p>
            </section>
          )}
        </main>
      </div>
    </ProtectedRoute>
  );
}