import { useState } from "react";
import Link from "next/link";
import { Bell, Check, Inbox } from "lucide-react";
import { useNotifications } from "@/hooks/useNotifications";

function timeAgo(iso) {
  if (!iso) return "";
  const then = new Date(iso).getTime();
  const now = Date.now();
  const s = Math.floor((now - then) / 1000);
  if (s < 60) return `${s}s ago`;
  const m = Math.floor(s / 60);
  if (m < 60) return `${m}m ago`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h}h ago`;
  const d = Math.floor(h / 24);
  return `${d}d ago`;
}

export default function NotificationBell() {
  const [open, setOpen] = useState(false);
  const { notifications, unread, markAllRead, isLoading } = useNotifications({
    refreshInterval: 30000,
  });

  const preview = notifications.slice(0, 8);

  return (
    <div className="relative">
      <button
        onClick={() => setOpen((v) => !v)}
        className="relative inline-flex h-9 w-9 items-center justify-center rounded-lg text-onyx-500 transition-colors hover:bg-onyx-100 hover:text-onyx-900 dark:text-onyx-400 dark:hover:bg-onyx-800 dark:hover:text-onyx-100"
        aria-label="Notifications"
      >
        <Bell className="h-4 w-4" />
        {unread > 0 && (
          <span className="absolute right-1.5 top-1.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-primary-600 px-1 text-[9px] font-semibold text-white ring-2 ring-white dark:ring-onyx-950">
            {unread > 99 ? "99+" : unread}
          </span>
        )}
      </button>

      {open && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
          <div className="absolute right-0 z-50 mt-2 w-80 animate-scale-in overflow-hidden rounded-xl border border-onyx-200 bg-white shadow-lift dark:border-onyx-800 dark:bg-onyx-900">
            <div className="flex items-center justify-between border-b border-onyx-200 px-4 py-3 dark:border-onyx-800">
              <p className="text-sm font-semibold text-onyx-900 dark:text-white">
                Notifications
              </p>
              {unread > 0 && (
                <button
                  onClick={markAllRead}
                  className="inline-flex items-center gap-1 text-xs font-medium text-primary-600 hover:text-primary-700 dark:text-primary-400"
                >
                  <Check className="h-3 w-3" />
                  Mark all read
                </button>
              )}
            </div>

            <div className="max-h-80 overflow-y-auto scrollbar-thin">
              {isLoading ? (
                <div className="space-y-2 p-3">
                  {[0, 1, 2].map((i) => (
                    <div key={i} className="skeleton h-14 w-full rounded-lg" />
                  ))}
                </div>
              ) : preview.length === 0 ? (
                <div className="flex flex-col items-center gap-2 px-4 py-10 text-center">
                  <Inbox className="h-8 w-8 text-onyx-300 dark:text-onyx-700" />
                  <p className="text-sm text-onyx-500 dark:text-onyx-400">
                    No notifications yet
                  </p>
                  <p className="text-xs text-onyx-400 dark:text-onyx-500">
                    You'll be alerted when research completes.
                  </p>
                </div>
              ) : (
                preview.map((n) => {
                  const Wrapper = n.link ? Link : "div";
                  const wrapperProps = n.link
                    ? { href: n.link, onClick: () => setOpen(false) }
                    : {};
                  return (
                    <Wrapper
                      key={n.id}
                      {...wrapperProps}
                      className={`block border-b border-onyx-100 px-4 py-3 last:border-0 transition-colors hover:bg-onyx-50 dark:border-onyx-800/60 dark:hover:bg-onyx-800/40 ${
                        !n.is_read ? "bg-primary-50/40 dark:bg-primary-950/20" : ""
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        {!n.is_read && (
                          <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-primary-500" />
                        )}
                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-medium text-onyx-900 dark:text-white">
                            {n.title}
                          </p>
                          {n.body && (
                            <p className="mt-0.5 line-clamp-2 text-xs text-onyx-500 dark:text-onyx-400">
                              {n.body}
                            </p>
                          )}
                          <p className="mt-1 text-[10px] uppercase tracking-wider text-onyx-400">
                            {timeAgo(n.created_at)}
                          </p>
                        </div>
                      </div>
                    </Wrapper>
                  );
                })
              )}
            </div>

            <div className="border-t border-onyx-200 p-2 dark:border-onyx-800">
              <Link
                href="/notifications"
                onClick={() => setOpen(false)}
                className="block rounded-lg px-3 py-2 text-center text-xs font-medium text-primary-600 hover:bg-onyx-50 dark:text-primary-400 dark:hover:bg-onyx-800"
              >
                View all notifications
              </Link>
            </div>
          </div>
        </>
      )}
    </div>
  );
}