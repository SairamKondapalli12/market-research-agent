import { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import { ArrowLeft, Check } from "lucide-react";
import LoginForm from "@/components/auth/LoginForm";
import Logo from "@/components/common/Logo";
import { useAuth } from "@/context/AuthContext";

export default function LoginPage() {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && user) router.replace("/dashboard");
  }, [loading, user, router]);

  return (
    <main className="grid min-h-screen lg:grid-cols-2">
      {/* Left — form */}
      <div className="flex flex-col bg-onyx-50 dark:bg-onyx-950">
        <div className="flex items-center justify-between px-6 py-5 sm:px-10">
          <Logo size="md" href="/" />
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-onyx-500 transition-colors hover:text-onyx-900 dark:text-onyx-400 dark:hover:text-onyx-100"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to home
          </Link>
        </div>

        <div className="flex flex-1 items-center justify-center px-6 py-10 sm:px-10">
          <div className="w-full max-w-sm animate-slide-up">
            <h1 className="text-3xl font-bold tracking-tight text-onyx-950 dark:text-white">
              Welcome back.
            </h1>
            <p className="mt-2 text-sm text-onyx-500 dark:text-onyx-400">
              Sign in to continue to your dashboard.
            </p>

            <div className="mt-8">
              <LoginForm />
            </div>

            <p className="mt-6 text-center text-sm text-onyx-500 dark:text-onyx-400">
              Don't have an account?{" "}
              <Link
                href="/register"
                className="font-semibold text-primary-600 hover:text-primary-700 dark:text-primary-400"
              >
                Create one
              </Link>
            </p>
          </div>
        </div>
      </div>

      {/* Right — brand panel */}
      <div className="relative hidden overflow-hidden bg-gradient-to-br from-primary-600 via-primary-700 to-onyx-950 lg:block">
        <div className="pointer-events-none absolute inset-0 bg-grid-dark opacity-20" />
        <div className="pointer-events-none absolute -right-20 -top-20 h-96 w-96 rounded-full bg-primary-400/30 blur-3xl" />

        <div className="relative flex h-full flex-col justify-between p-12">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-primary-200">
              AI Market Research
            </p>
            <h2 className="mt-3 max-w-md text-4xl font-bold leading-tight text-white">
              Competitive intelligence, delivered in minutes.
            </h2>
            <p className="mt-4 max-w-md text-base leading-relaxed text-primary-100">
              Four AI agents research, analyse, and write reports so your
              team can focus on decisions.
            </p>
          </div>

          <ul className="space-y-3">
            {[
              "Live web search & scraping",
              "Structured SWOT per competitor",
              "Intelligence event timelines",
              "Export-ready reports",
            ].map((f) => (
              <li key={f} className="flex items-center gap-3 text-sm text-white">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white/20">
                  <Check className="h-3 w-3 text-white" strokeWidth={3} />
                </span>
                {f}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </main>
  );
}