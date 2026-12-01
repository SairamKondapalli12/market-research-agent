import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function PricingCards() {
  return (
    <section id="pricing" className="py-24">
      <div className="page-shell">
        <div className="mx-auto max-w-3xl text-center">
          <p className="section-eyebrow">Get Started</p>
          <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight text-onyx-950 sm:text-4xl dark:text-white">
            Ready to automate your research?
          </h2>
          <p className="mt-4 text-lg text-onyx-600 dark:text-onyx-400">
            Create an account today and generate your first analyst-grade report in minutes.
          </p>
          <div className="mt-10 flex justify-center gap-4">
            <Link href="/register" className="btn-primary btn-lg group">
              Create Account
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link href="/login" className="btn-secondary btn-lg">
              Sign In
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}