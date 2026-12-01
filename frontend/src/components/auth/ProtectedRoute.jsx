import { useEffect } from "react";
import { useRouter } from "next/router";
import { useAuth } from "@/context/AuthContext";
import Loader from "@/components/common/Loader";

export default function ProtectedRoute({ children, adminOnly = false }) {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (loading) return;
    if (!user) {
      router.replace("/login");
      return;
    }
    if (adminOnly && !user.is_superuser) {
      router.replace("/dashboard");
    }
  }, [loading, user, adminOnly, router]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-onyx-50 dark:bg-onyx-950">
        <Loader label="Verifying session…" />
      </div>
    );
  }

  if (!user) return null;
  if (adminOnly && !user.is_superuser) return null;
  return children;
}