import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function CTASection() {
  return (
    <section className="py-24">
      <div className="page-shell">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary-600 via-primary-700 to-onyx-950 px-8 py-16 sm:px-16 sm:py-20">
          <div className="pointer-events-none absolute inset-0 bg-grid-dark opacity-20" />
          <div className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full bg-primary-400/30 blur-3xl" />

          <div className="relative mx-auto max-w-3xl text-center">
            <h2 className="text-balance text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Your first report is minutes away.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-balance text-lg text-primary-100">
              Sign up today and start automating your market research.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                href="/register"
                className="group inline-flex items-center justify-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-semibold text-primary-700 shadow-lift transition-all hover:shadow-glow hover:scale-[1.02] active:scale-[0.98]"
              >
                Start free
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link
                href="/login"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-all hover:bg-white/20"
              >
                Sign in
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}