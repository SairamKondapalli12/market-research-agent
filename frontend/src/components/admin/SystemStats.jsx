import {
  Activity,
  AlertTriangle,
  CheckCircle2,
  Database,
  HardDrive,
  Server,
  Zap,
} from "lucide-react";

function StatusBadge({ status }) {
  const s = (status || "unknown").toLowerCase();
  if (s === "connected" || s === "operational" || s === "healthy") {
    return (
      <span className="badge-success">
        <CheckCircle2 className="h-3 w-3" />
        Operational
      </span>
    );
  }
  if (s === "degraded") {
    return (
      <span className="badge-warning">
        <AlertTriangle className="h-3 w-3" />
        Degraded
      </span>
    );
  }
  if (s === "down" || s === "disconnected" || s === "error") {
    return (
      <span className="badge-danger">
        <AlertTriangle className="h-3 w-3" />
        Down
      </span>
    );
  }
  return <span className="badge-neutral">Unknown</span>;
}

function ServiceCard({ icon: Icon, name, status, detail }) {
  return (
    <div className="flex items-center justify-between rounded-xl border border-onyx-200 p-4 dark:border-onyx-800">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-50 text-primary-600 dark:bg-primary-950/50 dark:text-primary-400">
          <Icon className="h-4 w-4" strokeWidth={2.2} />
        </div>
        <div>
          <p className="text-sm font-semibold text-onyx-900 dark:text-white">
            {name}
          </p>
          <p className="text-xs text-onyx-500 dark:text-onyx-400">{detail}</p>
        </div>
      </div>
      <StatusBadge status={status} />
    </div>
  );
}

export default function SystemStats({ health }) {
  if (!health) {
    return (
      <div className="card">
        <div className="space-y-3">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="skeleton h-16 w-full rounded-xl" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Service grid */}
      <section className="card">
        <header className="card-section-title">
          <Server className="h-4 w-4 text-primary-600" />
          <span>Services</span>
        </header>
        <div className="grid gap-3 lg:grid-cols-2">
          <ServiceCard
            icon={Database}
            name="PostgreSQL"
            status={health.database}
            detail="Primary datastore"
          />
          <ServiceCard
            icon={Server}
            name="Redis Queue"
            status={health.redis}
            detail="Background tasks and pub/sub"
          />
          <ServiceCard
            icon={Activity}
            name="Agent Pipeline"
            status={health.pipeline}
            detail="Research workers"
          />
          <ServiceCard
            icon={Zap}
            name="API Gateway"
            status={health.api}
            detail="FastAPI endpoints"
          />
        </div>
      </section>

      {/* Database stats */}
      <section className="card">
        <header className="card-section-title">
          <Database className="h-4 w-4 text-primary-600" />
          <span>Database</span>
        </header>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-wider text-onyx-500">
              Total Users
            </p>
            <p className="mt-1 text-2xl font-semibold text-onyx-900 dark:text-white">
              {health.total_users ?? 0}
            </p>
          </div>
          <div>
            <p className="text-[11px] font-medium uppercase tracking-wider text-onyx-500">
              Active Users
            </p>
            <p className="mt-1 text-2xl font-semibold text-onyx-900 dark:text-white">
              {health.active_users ?? 0}
            </p>
          </div>
          <div>
            <p className="text-[11px] font-medium uppercase tracking-wider text-onyx-500">
              Total Reports
            </p>
            <p className="mt-1 text-2xl font-semibold text-onyx-900 dark:text-white">
              {health.total_reports ?? 0}
            </p>
          </div>
          <div>
            <p className="text-[11px] font-medium uppercase tracking-wider text-onyx-500">
              Total Research
            </p>
            <p className="mt-1 text-2xl font-semibold text-onyx-900 dark:text-white">
              {health.total_research ?? 0}
            </p>
          </div>
        </div>
      </section>

      {/* Storage */}
      <section className="card">
        <header className="card-section-title">
          <HardDrive className="h-4 w-4 text-primary-600" />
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
          {health.storage_percent || 0}% used on the application server disk
        </p>
      </section>
    </div>
  );
}