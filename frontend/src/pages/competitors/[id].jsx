import { useRouter } from "next/router";
import Navbar from "@/components/common/Navbar";
import Sidebar from "@/components/common/Sidebar";
import ProtectedRoute from "@/components/auth/ProtectedRoute";
import CompetitorDetail from "@/components/competitor/CompetitorDetail";
import CompetitorWatchlist from "@/components/competitor/CompetitorWatchlist";
import { useCompetitor } from "@/hooks/useCompetitors";

export default function CompetitorDetailPage() {
  const router = useRouter();
  const { id } = router.query;
  const { competitor, isLoading } = useCompetitor(id);

  return (
    <ProtectedRoute>
      <Navbar />
      <div className="page-shell flex gap-6 py-8">
        <Sidebar />
        <main className="min-w-0 flex-1 space-y-6">
          {isLoading ? (
            <div className="card">
              <div className="skeleton h-8 w-1/3" />
              <div className="mt-4 skeleton h-4 w-2/3" />
            </div>
          ) : competitor ? (
            <>
              <CompetitorDetail competitor={competitor} />
              <CompetitorWatchlist competitor={competitor} />
            </>
          ) : (
            <div className="card text-center">
              <p className="text-sm text-onyx-500">Competitor not found.</p>
            </div>
          )}
        </main>
      </div>
    </ProtectedRoute>
  );
}