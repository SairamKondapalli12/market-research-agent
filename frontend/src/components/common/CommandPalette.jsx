import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/router";
import {
  ArrowRight,
  BarChart3,
  FileText,
  Inbox,
  LayoutDashboard,
  Moon,
  PlusCircle,
  Search,
  Settings,
  Star,
  Sun,
  User,
  Users,
} from "lucide-react";
import { useTheme } from "@/context/ThemeContext";
import { useAuth } from "@/context/AuthContext";

const NAV = [
  { id: "dashboard", label: "Go to Dashboard", icon: LayoutDashboard, href: "/dashboard" },
  { id: "new-research", label: "Start New Research", icon: PlusCircle, href: "/research/new" },
  { id: "reports", label: "View Reports", icon: FileText, href: "/reports" },
  { id: "competitors", label: "View Competitors", icon: Users, href: "/competitors" },
  { id: "feed", label: "Intelligence Feed", icon: Inbox, href: "/feed" },
  { id: "analytics", label: "Analytics", icon: BarChart3, href: "/analytics" },
  { id: "watchlist", label: "Watchlist", icon: Star, href: "/watchlist" },
  { id: "settings", label: "Settings", icon: Settings, href: "/settings" },
  { id: "profile", label: "My Profile", icon: User, href: "/profile" },
];

export default function CommandPalette({ open, onClose }) {
  const router = useRouter();
  const { theme, toggle } = useTheme();
  const { user, logout } = useAuth();
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef(null);

  const actions = useMemo(() => {
    const list = [...NAV];
    list.push({
      id: "toggle-theme",
      label: `Switch to ${theme === "light" ? "dark" : "light"} mode`,
      icon: theme === "light" ? Moon : Sun,
      action: () => {
        toggle();
        onClose();
      },
    });
    if (user) {
      list.push({
        id: "logout",
        label: "Sign out",
        icon: User,
        action: async () => {
          await logout();
          router.push("/");
        },
      });
    }
    return list;
  }, [theme, toggle, user, logout, router, onClose]);

  const filtered = useMemo(() => {
    if (!query.trim()) return actions;
    const q = query.toLowerCase();
    return actions.filter((a) => a.label.toLowerCase().includes(q));
  }, [query, actions]);

  useEffect(() => {
    if (open) {
      setQuery("");
      setActiveIndex(0);
      setTimeout(() => inputRef.current?.focus(), 30);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIndex((i) => Math.min(i + 1, filtered.length - 1));
      }
      if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIndex((i) => Math.max(i - 1, 0));
      }
      if (e.key === "Enter") {
        e.preventDefault();
        const item = filtered[activeIndex];
        if (!item) return;
        if (item.href) {
          router.push(item.href);
          onClose();
        } else if (item.action) {
          item.action();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, filtered, activeIndex, router, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-start justify-center bg-onyx-950/60 p-4 pt-[10vh] backdrop-blur-sm animate-fade-in"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl animate-scale-in overflow-hidden rounded-2xl border border-onyx-200 bg-white shadow-lift dark:border-onyx-800 dark:bg-onyx-900"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-onyx-200 px-4 py-3 dark:border-onyx-800">
          <Search className="h-4 w-4 text-onyx-400" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a command or search…"
            className="flex-1 border-0 bg-transparent text-sm text-onyx-900 placeholder-onyx-400 outline-none focus:ring-0 dark:text-white dark:placeholder-onyx-500"
          />
          <kbd className="rounded border border-onyx-200 bg-onyx-50 px-1.5 py-0.5 text-[10px] font-medium text-onyx-500 dark:border-onyx-700 dark:bg-onyx-950 dark:text-onyx-400">
            ESC
          </kbd>
        </div>

        <div className="max-h-80 overflow-y-auto scrollbar-thin p-2">
          {filtered.length === 0 ? (
            <p className="px-3 py-8 text-center text-sm text-onyx-500">
              No results for "{query}"
            </p>
          ) : (
            filtered.map((item, i) => {
              const Icon = item.icon;
              const active = i === activeIndex;
              return (
                <button
                  key={item.id}
                  onMouseEnter={() => setActiveIndex(i)}
                  onClick={() => {
                    if (item.href) {
                      router.push(item.href);
                      onClose();
                    } else if (item.action) {
                      item.action();
                    }
                  }}
                  className={active ? "command-item-active w-full" : "command-item w-full"}
                >
                  <Icon
                    className={`h-4 w-4 shrink-0 ${
                      active
                        ? "text-primary-600 dark:text-primary-400"
                        : "text-onyx-400"
                    }`}
                  />
                  <span className="flex-1 text-left">{item.label}</span>
                  {active && (
                    <ArrowRight className="h-3.5 w-3.5 text-primary-500" />
                  )}
                </button>
              );
            })
          )}
        </div>

        <div className="flex items-center justify-between border-t border-onyx-200 px-4 py-2 text-[10px] text-onyx-400 dark:border-onyx-800">
          <span className="flex items-center gap-3">
            <span className="flex items-center gap-1">
              <kbd className="rounded border border-onyx-200 bg-onyx-50 px-1 dark:border-onyx-700 dark:bg-onyx-950">
                ↑↓
              </kbd>
              Navigate
            </span>
            <span className="flex items-center gap-1">
              <kbd className="rounded border border-onyx-200 bg-onyx-50 px-1 dark:border-onyx-700 dark:bg-onyx-950">
                ↵
              </kbd>
              Select
            </span>
          </span>
          <span>AI Market Research</span>
        </div>
      </div>
    </div>
  );
}