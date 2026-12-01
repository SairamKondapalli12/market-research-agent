import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-onyx-200/80 bg-white/50 py-6 backdrop-blur-sm dark:border-onyx-800/80 dark:bg-onyx-950/50">
      <div className="page-shell flex flex-col items-center justify-between gap-2 text-xs text-onyx-500 sm:flex-row dark:text-onyx-500">
        <p>© {new Date().getFullYear()} AI Market Research. All rights reserved.</p>
        <div className="flex items-center gap-4">
          <Link href="/help" className="transition-colors hover:text-primary-600">
            Help
          </Link>
          <span className="h-3 w-px bg-onyx-200 dark:bg-onyx-800" />
          <span>Powered by Gemini · Tavily · Playwright</span>
        </div>
      </div>
    </footer>
  );
}