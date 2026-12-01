import { useState } from "react";
import { RefreshCw } from "lucide-react";
import Navbar from "@/components/common/Navbar";
import AdminSidebar from "@/components/admin/AdminSidebar";
import ProtectedRoute from "@/components/auth/ProtectedRoute";
import PageHeader from "@/components/common/PageHeader";
import UserTable from "@/components/admin/UserTable";
import ConfirmDialog from "@/components/common/ConfirmDialog";
import { useAdminUsers } from "@/hooks/useAdminStats";
import { adminService } from "@/services/adminService";
import { useAuth } from "@/context/AuthContext";
import { useNotifications } from "@/context/NotificationContext";

export default function AdminUsersPage() {
  const { user: currentUser } = useAuth();
  const { push } = useNotifications();
  const { users, isLoading, refresh } = useAdminUsers();
  const [confirmDelete, setConfirmDelete] = useState(null);

  const handleDelete = async (u) => {
    try {
      await adminService.deleteUser(u.id);
      push(`Deleted ${u.email}`, "success");
      refresh();
    } catch (err) {
      push(err?.response?.data?.detail || "Failed to delete user.", "error");
    }
  };

  const handleToggleActive = async (u) => {
    try {
      await adminService.toggleActive(u.id);
      push(`Updated ${u.email}`, "success");
      refresh();
    } catch (err) {
      push(err?.response?.data?.detail || "Failed to update user.", "error");
    }
  };

  return (
    <ProtectedRoute adminOnly>
      <Navbar />
      <div className="page-shell flex gap-6 py-8">
        <AdminSidebar />
        <main className="min-w-0 flex-1 space-y-6">
          <PageHeader
            title="User Management"
            subtitle="View, edit, and manage accounts."
            actions={
              <button
                className="btn-secondary"
                onClick={refresh}
                disabled={isLoading}
              >
                <RefreshCw className={`h-4 w-4 ${isLoading ? "animate-spin" : ""}`} />
                Refresh
              </button>
            }
          />

          {isLoading ? (
            <div className="card">
              <div className="space-y-3">
                {[0, 1, 2, 3, 4].map((i) => (
                  <div key={i} className="skeleton h-14 w-full" />
                ))}
              </div>
            </div>
          ) : (
            <UserTable
              users={users}
              currentUserId={currentUser?.id}
              onDelete={(u) => setConfirmDelete(u)}
              onToggleActive={handleToggleActive}
            />
          )}
        </main>
      </div>

      <ConfirmDialog
        open={!!confirmDelete}
        onClose={() => setConfirmDelete(null)}
        onConfirm={() => confirmDelete && handleDelete(confirmDelete)}
        title={`Delete ${confirmDelete?.email}?`}
        description="This will permanently remove the user, all their research, reports, and watchlist items. This cannot be undone."
        confirmLabel="Delete user"
        danger
      />
    </ProtectedRoute>
  );
}