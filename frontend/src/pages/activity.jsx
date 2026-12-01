import { useMemo, useState } from "react";
import {
  Activity,
  AlertCircle,
  CheckCircle2,
  FileText,
  Info,
  Search,
  Star,
  Trash2,
  User,
  Users,
  Zap,
} from "lucide-react";
import Navbar from "@/components/common/Navbar";
import Sidebar from "@/components/common/Sidebar";
import ProtectedRoute from "@/components/auth/ProtectedRoute";
import PageHeader from "@/components/common/PageHeader";
import EmptyState from "@/components/common/EmptyState";
import { useActivity } from "@/hooks/useActivity";

const ICON_MAP = {
  "research.completed": CheckCircle2,
  "research.started": Zap,
  "research.failed": AlertCircle,
  "research.deleted": Trash2,
  "watchlist.added": Star,
  "watchlist.removed": Trash2,
  "report.exported": FileText,
  "auth.login": User,
};

const COLOR_MAP = {
  success: "text-success-600 bg-success-50 dark:bg-success-500/10",
  error: "text-danger-600 bg-danger-50 dark:bg-danger-500/10",
  warning: "text-warning-600 bg-warning-50 dark:bg-warning-500/10",
  info: "text-primary-600 bg-primary-50 dark:bg-primary-950/50",
};

function timeAgo(iso) {
  if (!iso) return "";
  const s = Math.floor((Date.now() - new Date(iso).getTime()) / 1000);
  if (s < 60) return `${s}s ago`;
  const m = Math.floor(s / 60);
  if (m < 60) return `${m}m ago`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h}h ago`;
  return `${Math.floor(h / 24)}d ago`;
}

export default function ActivityPage() {
  const { events, isLoading } = useActivity({ refreshInterval: 30000 });
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    if (!query.trim()) return events;
    const q = query.toLowerCase();
    return events.filter(
      (e) =>
        e.action?.toLowerCase().includes(q) ||
        e.target_label?.toLowerCase().includes(q) ||
        e.actor?.toLowerCase().includes(q)
    );
  }, [events, query]);

  return (
    <ProtectedRoute>
      <Navbar />
      <div className="page-shell flex gap-6 py-8">
        <Sidebar />
        <main className="min-w-0 flex-1 space-y-6">
          <PageHeader
            title="Activity"
            subtitle="Recent actions across your account."
          />

          <div className="relative max-w-md">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-onyx-400" />
            <input
              className="input pl-10"
              placeholder="Search activity…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>

          <div className="card">
            {isLoading ? (
              <div className="space-y-3">
                {[0, 1, 2, 3].map((i) => (
                  <div key={i} className="skeleton h-12 w-full" />
                ))}
              </div>
            ) : !filtered.length ? (
              <EmptyState
                icon={Activity}
                title={query ? "No matching activity" : "No activity yet"}
                description={
                  query
                    ? "Try a different search term."
                    : "Your research runs, watchlist changes, and exports will appear here."
                }
                action={
                  !query && { label: "Start Research", href: "/research/new" }
                }
              />
            ) : (
              <ul className="divide-y divide-onyx-100 dark:divide-onyx-800/60">
                {filtered.map((e) => {
                  const Icon = ICON_MAP[e.action] || Info;
                  const color = COLOR_MAP[e.level] || COLOR_MAP.info;
                  return (
                    <li key={e.id} className="flex items-start gap-3 py-3">
                      <div
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${color}`}
                      >
                        <Icon className="h-4 w-4" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-sm text-onyx-800 dark:text-onyx-200">
                          <span className="font-medium text-onyx-900 dark:text-white">
                            {e.actor || "System"}
                          </span>{" "}
                          <span className="text-onyx-600 dark:text-onyx-400">
                            {e.action.replace(/\./g, " ")}
                          </span>
                          {e.target_label && (
                            <>
                              {" "}
                              <span className="font-medium text-primary-600 dark:text-primary-400">
                                {e.target_label}
                              </span>
                            </>
                          )}
                        </p>
                        {e.detail && (
                          <p className="mt-0.5 line-clamp-2 text-xs text-onyx-500 dark:text-onyx-400">
                            {e.detail}
                          </p>
                        )}
                        <p className="mt-1 text-[10px] uppercase tracking-wider text-onyx-400">
                          {timeAgo(e.created_at)}
                        </p>
                      </div>
                      <span
                        className={`badge-${
                          e.level === "success"
                            ? "success"
                            : e.level === "error"
                            ? "danger"
                            : e.level === "warning"
                            ? "warning"
                            : "neutral"
                        } shrink-0`}
                      >
                        {e.level}
                      </span>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </main>
      </div>
    </ProtectedRoute>
  );
}