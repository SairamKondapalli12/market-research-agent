import { Bell, Check, Inbox } from "lucide-react";
import Navbar from "@/components/common/Navbar";
import Sidebar from "@/components/common/Sidebar";
import ProtectedRoute from "@/components/auth/ProtectedRoute";
import PageHeader from "@/components/common/PageHeader";
import EmptyState from "@/components/common/EmptyState";
import { useNotifications } from "@/hooks/useNotifications";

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

const TYPE_BADGE = {
  research_complete: "badge-success",
  significant_event: "badge-warning",
  watchlist_update: "badge-primary",
  error: "badge-danger",
};

const TYPE_LABEL = {
  research_complete: "Research",
  significant_event: "Event",
  watchlist_update: "Watchlist",
  error: "Error",
};

export default function NotificationsPage() {
  const { notifications, unread, isLoading, markRead, markAllRead } =
    useNotifications({ refreshInterval: 30000 });

  return (
    <ProtectedRoute>
      <Navbar />
      <div className="page-shell flex gap-6 py-8">
        <Sidebar />
        <main className="min-w-0 flex-1 space-y-6">
          <PageHeader
            title="Notifications"
            subtitle="Updates about your research and watchlist."
            actions={
              unread > 0 && (
                <button className="btn-secondary" onClick={markAllRead}>
                  <Check className="h-4 w-4" />
                  Mark all read
                </button>
              )
            }
          />

          <div className="card">
            {isLoading ? (
              <div className="space-y-3">
                {[0, 1, 2].map((i) => (
                  <div key={i} className="skeleton h-16 w-full rounded-xl" />
                ))}
              </div>
            ) : notifications.length === 0 ? (
              <EmptyState
                icon={Bell}
                title="No notifications yet"
                description="You'll see alerts here when research completes or significant events are detected."
              />
            ) : (
              <ul className="divide-y divide-onyx-100 dark:divide-onyx-800/60">
                {notifications.map((n) => (
                  <li
                    key={n.id}
                    className={`flex items-start gap-3 py-4 transition-colors ${
                      !n.is_read ? "bg-primary-50/30 dark:bg-primary-950/10" : ""
                    }`}
                  >
                    <span className="mt-1.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary-50 text-primary-600 dark:bg-primary-950/50 dark:text-primary-400">
                      <Bell className="h-4 w-4" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className={TYPE_BADGE[n.type] || "badge-neutral"}>
                          {TYPE_LABEL[n.type] || n.type}
                        </span>
                        <span className="text-xs text-onyx-500 dark:text-onyx-400">
                          {timeAgo(n.created_at)}
                        </span>
                      </div>
                      <p className="mt-1.5 text-sm font-medium text-onyx-900 dark:text-white">
                        {n.title}
                      </p>
                      {n.body && (
                        <p className="mt-0.5 text-sm text-onyx-600 dark:text-onyx-400">
                          {n.body}
                        </p>
                      )}
                    </div>
                    {!n.is_read && (
                      <button
                        onClick={() => markRead(n.id)}
                        className="shrink-0 text-xs font-medium text-primary-600 hover:text-primary-700 dark:text-primary-400"
                      >
                        Mark read
                      </button>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </main>
      </div>
    </ProtectedRoute>
  );
}