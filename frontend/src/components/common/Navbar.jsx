import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import { LogOut, Search, Settings as SettingsIcon, User } from "lucide-react";
import Logo from "./Logo";
import ThemeToggle from "./ThemeToggle";
import NotificationBell from "./NotificationBell";
import { useAuth } from "@/context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const router = useRouter();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        window.dispatchEvent(new CustomEvent("open-command-palette"));
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const initials = (user?.full_name || user?.email || "U")
    .split(" ")
    .map((s) => s[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <header className="sticky top-0 z-30 border-b border-onyx-200/80 bg-white/85 backdrop-blur-xl dark:border-onyx-800/80 dark:bg-onyx-950/85">
      <div className="page-shell flex h-16 items-center gap-3">
        <Logo size="md" />

        {/* Command palette trigger */}
        <button
          onClick={() =>
            window.dispatchEvent(new CustomEvent("open-command-palette"))
          }
          className="ml-6 hidden h-9 w-64 items-center gap-2 rounded-lg border border-onyx-200 bg-onyx-50 px-3 text-sm text-onyx-500 transition-colors hover:border-onyx-300 hover:bg-white lg:flex dark:border-onyx-800 dark:bg-onyx-900 dark:text-onyx-400 dark:hover:border-onyx-700 dark:hover:bg-onyx-800"
          aria-label="Open command palette"
        >
          <Search className="h-4 w-4" />
          <span className="flex-1 text-left">Search or jump to…</span>
          <kbd className="rounded border border-onyx-200 bg-white px-1.5 py-0.5 text-[10px] font-medium text-onyx-500 dark:border-onyx-700 dark:bg-onyx-950 dark:text-onyx-400">
            ⌘K
          </kbd>
        </button>

        <div className="ml-auto flex items-center gap-1">
          <NotificationBell />
          <ThemeToggle />

          {user ? (
            <div className="relative ml-1">
              <button
                onClick={() => setOpen((v) => !v)}
                className="flex items-center gap-2 rounded-lg p-1 transition-colors hover:bg-onyx-100 dark:hover:bg-onyx-800"
                aria-label="Account menu"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-primary-500 to-primary-700 text-[11px] font-semibold text-white shadow-glow-sm">
                  {initials}
                </span>
              </button>

              {open && (
                <>
                  <div
                    className="fixed inset-0 z-40"
                    onClick={() => setOpen(false)}
                  />
                  <div className="absolute right-0 z-50 mt-2 w-60 animate-scale-in overflow-hidden rounded-xl border border-onyx-200 bg-white shadow-lift dark:border-onyx-800 dark:bg-onyx-900">
                    <div className="border-b border-onyx-200 px-4 py-3 dark:border-onyx-800">
                      <p className="truncate text-sm font-semibold text-onyx-900 dark:text-white">
                        {user.full_name || "Account"}
                      </p>
                      <p className="truncate text-xs text-onyx-500 dark:text-onyx-400">
                        {user.email}
                      </p>
                    </div>

                    <div className="p-1">
                      <Link
                        href="/profile"
                        onClick={() => setOpen(false)}
                        className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-onyx-700 transition-colors hover:bg-onyx-100 dark:text-onyx-300 dark:hover:bg-onyx-800"
                      >
                        <User className="h-4 w-4" />
                        Profile
                      </Link>
                      <Link
                        href="/settings"
                        onClick={() => setOpen(false)}
                        className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-onyx-700 transition-colors hover:bg-onyx-100 dark:text-onyx-300 dark:hover:bg-onyx-800"
                      >
                        <SettingsIcon className="h-4 w-4" />
                        Settings
                      </Link>
                    </div>

                    <div className="border-t border-onyx-200 p-1 dark:border-onyx-800">
                      <button
                        onClick={async () => {
                          setOpen(false);
                          await logout();
                          router.push("/");
                        }}
                        className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-danger-600 transition-colors hover:bg-danger-50 dark:text-danger-500 dark:hover:bg-danger-500/10"
                      >
                        <LogOut className="h-4 w-4" />
                        Sign out
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>
          ) : (
            <Link href="/login" className="btn-primary btn-sm ml-2">
              Sign in
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}