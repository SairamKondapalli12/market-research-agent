import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Menu, X } from "lucide-react";
import Logo from "@/components/common/Logo";
import ThemeToggle from "@/components/common/ThemeToggle";
import { useAuth } from "@/context/AuthContext";

const LINKS = [
  { href: "#features", label: "Features" },
  { href: "#how", label: "How it works" },
  { href: "#pricing", label: "Pricing" },
  { href: "#faq", label: "FAQ" },
];

export default function LandingNavbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user } = useAuth();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled
          ? "border-b border-onyx-200/80 bg-white/80 backdrop-blur-xl dark:border-onyx-800/80 dark:bg-onyx-950/80"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="page-shell flex h-16 items-center justify-between">
        <Logo size="md" />

        <nav className="hidden items-center gap-1 md:flex">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="rounded-lg px-3 py-2 text-sm font-medium text-onyx-600 transition-colors hover:bg-onyx-100 hover:text-onyx-900 dark:text-onyx-400 dark:hover:bg-onyx-800 dark:hover:text-onyx-50"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          {user ? (
            <Link href="/dashboard" className="btn-primary btn-sm">
              Dashboard
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          ) : (
            <>
              <Link
                href="/login"
                className="hidden text-sm font-medium text-onyx-600 transition-colors hover:text-onyx-900 sm:inline-flex dark:text-onyx-400 dark:hover:text-onyx-50"
              >
                Sign in
              </Link>
              <Link href="/register" className="btn-primary btn-sm">
                Get started
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </>
          )}
          <button
            onClick={() => setMobileOpen((v) => !v)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-onyx-600 hover:bg-onyx-100 md:hidden dark:text-onyx-400 dark:hover:bg-onyx-800"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-onyx-200 bg-white md:hidden dark:border-onyx-800 dark:bg-onyx-950">
          <div className="page-shell space-y-1 py-4">
            {LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setMobileOpen(false)}
                className="block rounded-lg px-3 py-2 text-sm font-medium text-onyx-700 hover:bg-onyx-100 dark:text-onyx-300 dark:hover:bg-onyx-800"
              >
                {l.label}
              </a>
            ))}
            <Link
              href="/login"
              className="block rounded-lg px-3 py-2 text-sm font-medium text-onyx-700 hover:bg-onyx-100 dark:text-onyx-300 dark:hover:bg-onyx-800"
            >
              Sign in
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}