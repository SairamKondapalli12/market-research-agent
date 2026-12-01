import { useRouter } from "next/router";
import Navbar from "@/components/common/Navbar";
import Sidebar from "@/components/common/Sidebar";
import ProtectedRoute from "@/components/auth/ProtectedRoute";
import ReportViewer from "@/components/report/ReportViewer";
import { useReport } from "@/hooks/useReports";

export default function ReportDetailPage() {
  const router = useRouter();
  const { id } = router.query;
  const { report, isLoading } = useReport(id);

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
              <div className="mt-8 skeleton h-64 w-full" />
            </div>
          ) : report ? (
            <ReportViewer report={report} />
          ) : (
            <div className="card text-center">
              <p className="text-sm text-onyx-500">Report not found.</p>
            </div>
          )}
        </main>
      </div>
    </ProtectedRoute>
  );
}