import Link from "next/link";
import { useRouter } from "next/router";
import clsx from "clsx";
import {
  Activity,
  BarChart3,
  Bell,
  Calendar,
  FileText,
  GitCompare,
  HelpCircle,
  Inbox,
  LayoutDashboard,
  PlusCircle,
  Settings,
  Shield,
  Star,
  User,
  Users,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";

const MAIN_ITEMS = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/research/new", label: "New Research", icon: PlusCircle },
  { href: "/reports", label: "Reports", icon: FileText },
  { href: "/competitors", label: "Competitors", icon: Users },
  { href: "/feed", label: "Intelligence Feed", icon: Inbox },
  { href: "/analytics", label: "Analytics", icon: BarChart3 },
  { href: "/schedules", label: "Scheduled Runs", icon: Calendar },
  { href: "/compare", label: "Compare", icon: GitCompare },
  { href: "/watchlist", label: "Watchlist", icon: Star },
  { href: "/notifications", label: "Notifications", icon: Bell },
  { href: "/activity", label: "Activity", icon: Activity },
];

const SECONDARY_ITEMS = [
  { href: "/profile", label: "Profile", icon: User },
  { href: "/settings", label: "Settings", icon: Settings },
  { href: "/help", label: "Help & Support", icon: HelpCircle },
];

export default function Sidebar() {
  const router = useRouter();
  const { user } = useAuth();

  const renderLink = (item) => {
    const active =
      router.pathname === item.href ||
      (item.href !== "/dashboard" && router.pathname.startsWith(item.href));
    const Icon = item.icon;
    return (
      <Link
        key={item.href}
        href={item.href}
        className={clsx(active ? "nav-link-active" : "nav-link")}
      >
        <Icon
          className={clsx(
            "h-4 w-4 shrink-0",
            active ? "text-white" : "text-onyx-500"
          )}
          strokeWidth={2.2}
        />
        <span className="truncate">{item.label}</span>
      </Link>
    );
  };

  return (
    <aside className="sticky top-16 hidden h-[calc(100vh-4rem)] w-60 shrink-0 flex-col border-r border-onyx-200/80 bg-onyx-950 p-3 md:flex dark:border-onyx-800/80">
      <nav className="flex-1 space-y-0.5 overflow-y-auto scrollbar-thin">
        {MAIN_ITEMS.map(renderLink)}

        <div className="my-2 border-t border-onyx-800" />

        {SECONDARY_ITEMS.map(renderLink)}

        {user?.is_superuser && (
          <>
            <div className="my-2 border-t border-onyx-800" />
            <Link
              href="/admin"
              className={clsx(
                router.pathname.startsWith("/admin")
                  ? "nav-link-active"
                  : "nav-link"
              )}
            >
              <Shield
                className={clsx(
                  "h-4 w-4 shrink-0",
                  router.pathname.startsWith("/admin")
                    ? "text-white"
                    : "text-onyx-500"
                )}
                strokeWidth={2.2}
              />
              <span>Admin</span>
            </Link>
          </>
        )}
      </nav>

      <div className="mt-4 rounded-xl border border-onyx-800 bg-gradient-to-br from-onyx-900 to-onyx-950 p-4">
        <div className="mb-2 flex items-center gap-2">
          <BarChart3 className="h-3.5 w-3.5 text-primary-400" />
          <span className="text-[11px] font-semibold uppercase tracking-wider text-primary-400">
            Pro tip
          </span>
        </div>
        <p className="text-xs leading-relaxed text-onyx-400">
          Press{" "}
          <kbd className="rounded border border-onyx-700 bg-onyx-900 px-1 text-[10px]">
            ⌘K
          </kbd>{" "}
          anywhere to jump between pages or start new research.
        </p>
      </div>
    </aside>
  );
}