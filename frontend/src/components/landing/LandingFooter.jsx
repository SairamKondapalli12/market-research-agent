import Link from "next/link";
import Logo from "@/components/common/Logo";

const COLUMNS = [
  {
    title: "Product",
    links: [
      { href: "/#features", label: "Features" },
      { href: "/#how", label: "How it works" },
      { href: "/dashboard", label: "Dashboard" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/about", label: "About" },
      { href: "/#faq", label: "FAQ" },
      { href: "/help", label: "Help center" },
    ],
  },
];

export default function LandingFooter() {
  return (
    <footer className="border-t border-onyx-200 bg-white dark:border-onyx-800 dark:bg-onyx-950">
      <div className="page-shell py-16">
        <div className="grid gap-12 lg:grid-cols-6">
          <div className="lg:col-span-4">
            <Logo size="md" />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-onyx-500 dark:text-onyx-400">
              Autonomous competitive intelligence for modern teams.
            </p>
          </div>

          {COLUMNS.map((col) => (
            <div key={col.title}>
              <h4 className="text-sm font-semibold text-onyx-900 dark:text-white">
                {col.title}
              </h4>
              <ul className="mt-4 space-y-3">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link
                      href={l.href}
                      className="text-sm text-onyx-500 transition-colors hover:text-primary-600 dark:text-onyx-400 dark:hover:text-primary-400"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-onyx-200 pt-8 sm:flex-row dark:border-onyx-800">
          <p className="text-xs text-onyx-500 dark:text-onyx-500">
            © {new Date().getFullYear()} AI Market Research. All rights reserved.
          </p>
          <p className="text-xs text-onyx-500 dark:text-onyx-500">
            Built with Gemini · Tavily · Playwright
          </p>
        </div>
      </div>
    </footer>
  );
}