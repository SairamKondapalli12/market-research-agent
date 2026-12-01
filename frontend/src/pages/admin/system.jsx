import { RefreshCw } from "lucide-react";
import Navbar from "@/components/common/Navbar";
import AdminSidebar from "@/components/admin/AdminSidebar";
import ProtectedRoute from "@/components/auth/ProtectedRoute";
import PageHeader from "@/components/common/PageHeader";
import SystemStats from "@/components/admin/SystemStats";
import { useAdminSystemHealth } from "@/hooks/useAdminStats";

export default function AdminSystemPage() {
  const { health, isLoading, refresh } = useAdminSystemHealth();

  return (
    <ProtectedRoute adminOnly>
      <Navbar />
      <div className="page-shell flex gap-6 py-8">
        <AdminSidebar />
        <main className="min-w-0 flex-1 space-y-6">
          <PageHeader
            title="System Health"
            subtitle="Database, queue, and API status."
            actions={
              <button
                className="btn-secondary"
                onClick={refresh}
                disabled={isLoading}
              >
                <RefreshCw
                  className={`h-4 w-4 ${isLoading ? "animate-spin" : ""}`}
                />
                Refresh
              </button>
            }
          />
          <SystemStats health={health} />
        </main>
      </div>
    </ProtectedRoute>
  );
}