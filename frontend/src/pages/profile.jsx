import { Mail, Shield, User } from "lucide-react";
import Navbar from "@/components/common/Navbar";
import Sidebar from "@/components/common/Sidebar";
import ProtectedRoute from "@/components/auth/ProtectedRoute";
import PageHeader from "@/components/common/PageHeader";
import Avatar from "@/components/common/Avatar";
import { useAuth } from "@/context/AuthContext";

export default function ProfilePage() {
  const { user } = useAuth();
  if (!user) return null;

  return (
    <ProtectedRoute>
      <Navbar />
      <div className="page-shell flex gap-6 py-8">
        <Sidebar />
        <main className="min-w-0 flex-1 space-y-6">
          <PageHeader title="Profile" subtitle="Your account information." />

          <div className="card">
            <div className="flex items-center gap-4">
              <Avatar name={user.full_name || user.email} size="lg" />
              <div>
                <p className="text-lg font-semibold text-onyx-900 dark:text-white">
                  {user.full_name || "Unnamed User"}
                </p>
                <p className="text-sm text-onyx-500 dark:text-onyx-400">
                  {user.email}
                </p>
              </div>
            </div>

            <div className="mt-6 grid gap-4 border-t border-onyx-200 pt-6 sm:grid-cols-3 dark:border-onyx-800">
              <div>
                <p className="text-[11px] font-medium uppercase tracking-wider text-onyx-500">
                  Email
                </p>
                <p className="mt-1 flex items-center gap-2 text-sm text-onyx-900 dark:text-white">
                  <Mail className="h-3.5 w-3.5 text-onyx-400" />
                  {user.email}
                </p>
              </div>
              <div>
                <p className="text-[11px] font-medium uppercase tracking-wider text-onyx-500">
                  Role
                </p>
                <p className="mt-1 flex items-center gap-2 text-sm text-onyx-900 dark:text-white">
                  <Shield className="h-3.5 w-3.5 text-onyx-400" />
                  {user.is_superuser ? "Administrator" : "User"}
                </p>
              </div>
              <div>
                <p className="text-[11px] font-medium uppercase tracking-wider text-onyx-500">
                  Member Since
                </p>
                <p className="mt-1 flex items-center gap-2 text-sm text-onyx-900 dark:text-white">
                  <User className="h-3.5 w-3.5 text-onyx-400" />
                  {new Date(user.created_at).toLocaleDateString()}
                </p>
              </div>
            </div>
          </div>
        </main>
      </div>
    </ProtectedRoute>
  );
}