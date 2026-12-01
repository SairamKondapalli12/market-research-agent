import { useRouter } from "next/router";
import Navbar from "@/components/common/Navbar";
import Sidebar from "@/components/common/Sidebar";
import ProtectedRoute from "@/components/auth/ProtectedRoute";
import DiffViewer from "@/components/report/DiffViewer";
import { useReportDiff } from "@/hooks/useReportDiff";

export default function ReportDiffPage() {
  const router = useRouter();
  const { id } = router.query;
  const { diff, isLoading, error } = useReportDiff(id);

  return (
    <ProtectedRoute>
      <Navbar />
      <div className="page-shell flex gap-6 py-8">
        <Sidebar />
        <main className="min-w-0 flex-1">
          {isLoading ? (
            <div className="card">
              <div className="skeleton h-8 w-1/3" />
              <div className="mt-4 skeleton h-4 w-2/3" />
            </div>
          ) : error || !diff ? (
            <div className="card text-center">
              <p className="text-sm text-onyx-500">
                No diff available for this report. Diffs are generated when a
                scheduled re-run produces a new report for the same company.
              </p>
            </div>
          ) : (
            <DiffViewer diff={diff} />
          )}
        </main>
      </div>
    </ProtectedRoute>
  );
}