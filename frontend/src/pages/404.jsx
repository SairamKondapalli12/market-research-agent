import Link from "next/link";
import { ArrowRight, Home, Search } from "lucide-react";
import Logo from "@/components/common/Logo";

export default function NotFound() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-onyx-50 dark:bg-onyx-950">
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-[0.3] dark:hidden" />
      <div className="pointer-events-none absolute inset-0 hidden bg-grid-dark opacity-[0.3] dark:block" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[600px] bg-radial-primary" />

      <div className="relative page-shell max-w-lg text-center">
        <div className="mb-8 flex justify-center">
          <Logo size="lg" href="/" />
        </div>
        <p className="text-sm font-semibold uppercase tracking-widest text-primary-600 dark:text-primary-400">
          Error 404
        </p>
        <h1 className="mt-3 text-4xl font-bold tracking-tight text-onyx-950 dark:text-white sm:text-5xl">
          Page not found
        </h1>
        <p className="mt-4 text-balance text-onyx-600 dark:text-onyx-400">
          The page you're looking for doesn't exist or has been moved.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link href="/" className="btn-primary group">
            <Home className="h-4 w-4" />
            Back to home
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
          <Link href="/dashboard" className="btn-secondary">
            <Search className="h-4 w-4" />
            Go to dashboard
          </Link>
        </div>
      </div>
    </main>
  );
}