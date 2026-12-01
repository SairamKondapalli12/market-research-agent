import { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import { ArrowLeft, Check, ShieldCheck, Sparkles, Zap } from "lucide-react";
import RegisterForm from "@/components/auth/RegisterForm";
import Logo from "@/components/common/Logo";
import { useAuth } from "@/context/AuthContext";

export default function RegisterPage() {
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
              Create your account.
            </h1>
            <p className="mt-2 text-sm text-onyx-500 dark:text-onyx-400">
              Free to start. No credit card required.
            </p>

            <div className="mt-8">
              <RegisterForm onSuccess={() => router.push("/login")} />
            </div>

            <p className="mt-6 text-center text-sm text-onyx-500 dark:text-onyx-400">
              Already have an account?{" "}
              <Link
                href="/login"
                className="font-semibold text-primary-600 hover:text-primary-700 dark:text-primary-400"
              >
                Sign in
              </Link>
            </p>
          </div>
        </div>
      </div>

      {/* Right — brand panel */}
      <div className="relative hidden overflow-hidden bg-gradient-to-br from-onyx-950 via-onyx-900 to-primary-950 lg:block">
        <div className="pointer-events-none absolute inset-0 bg-grid-dark opacity-20" />
        <div className="pointer-events-none absolute -left-20 -bottom-20 h-96 w-96 rounded-full bg-primary-500/20 blur-3xl" />

        <div className="relative flex h-full flex-col justify-between p-12">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-primary-300">
              Get started
            </p>
            <h2 className="mt-3 max-w-md text-4xl font-bold leading-tight text-white">
              Everything you need for competitive intelligence.
            </h2>
          </div>

          <div className="space-y-6">
            {[
              {
                icon: Sparkles,
                title: "Four specialised agents",
                desc: "Manager, Researcher, Analyst, and Report Writer working together.",
              },
              {
                icon: Zap,
                title: "Live data, real sources",
                desc: "Every insight is traceable back to its origin URL.",
              },
              {
                icon: ShieldCheck,
                title: "Private by default",
                desc: "Your reports stay in your workspace. Delete anytime.",
              },
            ].map((f) => (
              <div key={f.title} className="flex items-start gap-4">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/10 backdrop-blur-sm">
                  <f.icon className="h-4 w-4 text-white" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-white">{f.title}</p>
                  <p className="mt-1 text-sm text-onyx-300">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <p className="text-xs text-onyx-400">
            By creating an account you agree to our{" "}
            <Link href="/about" className="text-primary-300 hover:text-primary-200">
              Terms
            </Link>{" "}
            and{" "}
            <Link href="/about" className="text-primary-300 hover:text-primary-200">
              Privacy Policy
            </Link>
            .
          </p>
        </div>
      </div>
    </main>
  );
}