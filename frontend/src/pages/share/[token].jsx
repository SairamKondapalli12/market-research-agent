import { useRouter } from "next/router";
import Link from "next/link";
import { ArrowLeft, FileText } from "lucide-react";
import Logo from "@/components/common/Logo";

export default function SharedReportPage() {
  const router = useRouter();
  const { token } = router.query;

  return (
    <main className="min-h-screen bg-onyx-50 dark:bg-onyx-950">
      <header className="border-b border-onyx-200 bg-white dark:border-onyx-800 dark:bg-onyx-900">
        <div className="page-shell flex h-16 items-center justify-between">
          <Logo size="md" href="/" />
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-onyx-500 hover:text-onyx-900 dark:text-onyx-400"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to home
          </Link>
        </div>
      </header>

      <div className="page-shell py-16 text-center">
        <div className="mx-auto max-w-md">
          <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-50 text-primary-600 dark:bg-primary-950/50">
            <FileText className="h-5 w-5" />
          </div>
          <h1 className="text-2xl font-bold text-onyx-950 dark:text-white">
            Shared report
          </h1>
          <p className="mt-2 text-sm text-onyx-500 dark:text-onyx-400">
            Token: <code className="font-mono">{token}</code>
          </p>
          <p className="mt-6 text-sm text-onyx-500 dark:text-onyx-400">
            This shared report viewer is a placeholder. Wire it to the backend
            <code className="mx-1 font-mono">/api/v1/reports/share/{"{token}"}</code>
            endpoint to display real content.
          </p>
        </div>
      </div>
    </main>
  );
}