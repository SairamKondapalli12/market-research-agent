import Link from "next/link";
import { useRouter } from "next/router";
import clsx from "clsx";
import {
  Activity,
  ArrowLeft,
  LayoutDashboard,
  Server,
  Shield,
  Users,
} from "lucide-react";

const ITEMS = [
  { href: "/admin", label: "Overview", icon: LayoutDashboard, exact: true },
  { href: "/admin/users", label: "Users", icon: Users },
  { href: "/admin/system", label: "System Health", icon: Server },
];

export default function AdminSidebar() {
  const router = useRouter();

  const isActive = (item) =>
    item.exact
      ? router.pathname === item.href
      : router.pathname.startsWith(item.href);

  return (
    <aside className="sticky top-16 hidden h-[calc(100vh-4rem)] w-60 shrink-0 flex-col border-r border-onyx-200/80 bg-white p-3 md:flex dark:border-onyx-800/80 dark:bg-onyx-900">
      <div className="mb-3 flex items-center gap-2 px-2 py-2">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-primary-500 to-primary-700 shadow-glow-sm">
          <Shield className="h-4 w-4 text-white" strokeWidth={2.5} />
        </div>
        <div>
          <p className="text-sm font-semibold text-onyx-900 dark:text-white">
            Admin Console
          </p>
          <p className="text-[10px] uppercase tracking-wider text-onyx-500">
            System Management
          </p>
        </div>
      </div>

      <nav className="flex-1 space-y-0.5">
        {ITEMS.map((item) => {
          const active = isActive(item);
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={clsx(
                "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-all duration-150",
                active
                  ? "bg-primary-50 text-primary-700 dark:bg-primary-950/50 dark:text-primary-300"
                  : "text-onyx-600 hover:bg-onyx-100 hover:text-onyx-900 dark:text-onyx-400 dark:hover:bg-onyx-800 dark:hover:text-onyx-100"
              )}
            >
              <Icon
                className={clsx(
                  "h-4 w-4 shrink-0",
                  active ? "text-primary-600 dark:text-primary-400" : "text-onyx-400"
                )}
                strokeWidth={2.2}
              />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-onyx-200 pt-3 dark:border-onyx-800">
        <Link
          href="/dashboard"
          className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-onyx-500 transition-all hover:bg-onyx-100 hover:text-onyx-900 dark:text-onyx-500 dark:hover:bg-onyx-800 dark:hover:text-onyx-100"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to app
        </Link>
      </div>

      <div className="mt-3 rounded-xl border border-onyx-200 bg-gradient-to-br from-primary-50 to-white p-3 dark:border-onyx-800 dark:from-primary-950/30 dark:to-onyx-900">
        <div className="mb-1.5 flex items-center gap-2">
          <Activity className="h-3.5 w-3.5 text-primary-600" />
          <span className="text-[10px] font-semibold uppercase tracking-wider text-primary-700 dark:text-primary-400">
            System Status
          </span>
        </div>
        <p className="text-xs leading-relaxed text-onyx-600 dark:text-onyx-400">
          All services operational. Last incident: none.
        </p>
      </div>
    </aside>
  );
}