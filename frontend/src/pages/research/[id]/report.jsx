import { useRouter } from "next/router";
import Navbar from "@/components/common/Navbar";
import Sidebar from "@/components/common/Sidebar";
import ProtectedRoute from "@/components/auth/ProtectedRoute";
import ReportViewer from "@/components/report/ReportViewer";
import { useResearch } from "@/hooks/useResearch";

export default function ResearchReportPage() {
  const router = useRouter();
  const { id } = router.query;
  const { request, isLoading } = useResearch(id);

  const report = request?.reports?.[0];
  const competitors = request?.competitors || [];
  const events = request?.intelligence_events || [];

  return (
    <ProtectedRoute>
      <Navbar />
      <div className="page-shell flex gap-6 py-8">
        <Sidebar />
        <main className="min-w-0 flex-1">
          {isLoading ? (
            <div className="card">
              <div className="skeleton h-8 w-1/3" />
            </div>
          ) : report ? (
            <ReportViewer
              report={report}
              competitors={competitors}
              events={events}
            />
          ) : (
            <div className="card text-center">
              <p className="text-sm text-onyx-500">Report not available yet.</p>
            </div>
          )}
        </main>
      </div>
    </ProtectedRoute>
  );
}