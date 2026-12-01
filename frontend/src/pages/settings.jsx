import Navbar from "@/components/common/Navbar";
import Sidebar from "@/components/common/Sidebar";
import ProtectedRoute from "@/components/auth/ProtectedRoute";
import PageHeader from "@/components/common/PageHeader";
import AccountSettings from "@/components/settings/AccountSettings";
import ApiKeyManager from "@/components/settings/ApiKeyManager";
import NotificationPrefs from "@/components/settings/NotificationPrefs";
import { useAuth } from "@/context/AuthContext";

export default function SettingsPage() {
  const { user } = useAuth();

  return (
    <ProtectedRoute>
      <Navbar />
      <div className="page-shell flex gap-6 py-8">
        <Sidebar />
        <main className="min-w-0 flex-1 space-y-6">
          <PageHeader
            title="Settings"
            subtitle="Manage your account and preferences."
          />
          <div className="grid gap-6 lg:grid-cols-2">
            <AccountSettings user={user} />
            <ApiKeyManager user={user} />
            <div className="lg:col-span-2">
              <NotificationPrefs user={user} />
            </div>
          </div>
        </main>
      </div>
    </ProtectedRoute>
  );
}