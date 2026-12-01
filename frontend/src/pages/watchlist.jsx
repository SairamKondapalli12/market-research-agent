import { useState } from "react";
import useSWR from "swr";
import { Plus, Star } from "lucide-react";
import Navbar from "@/components/common/Navbar";
import Sidebar from "@/components/common/Sidebar";
import ProtectedRoute from "@/components/auth/ProtectedRoute";
import PageHeader from "@/components/common/PageHeader";
import WatchlistTable from "@/components/watchlist/WatchlistTable";
import { watchlistService } from "@/services/watchlistService";
import { useNotifications } from "@/context/NotificationContext";

export default function WatchlistPage() {
  const { push } = useNotifications();
  const { data, isLoading, mutate } = useSWR("/watchlist", () =>
    watchlistService.list()
  );
  const [company, setCompany] = useState("");

  const add = async (e) => {
    e.preventDefault();
    if (!company.trim()) return;
    try {
      await watchlistService.add({
        company_name: company.trim(),
        monitoring_frequency: "weekly",
      });
      setCompany("");
      push("Added to watchlist.", "success");
      mutate();
    } catch (err) {
      push(err?.response?.data?.detail || "Failed to add.", "error");
    }
  };

  return (
    <ProtectedRoute>
      <Navbar />
      <div className="page-shell flex gap-6 py-8">
        <Sidebar />
        <main className="min-w-0 flex-1 space-y-6">
          <PageHeader
            title="Watchlist"
            subtitle="Companies you want to monitor on a schedule."
          />

          <form onSubmit={add} className="card flex flex-wrap items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-50 text-primary-600 dark:bg-primary-950/50 dark:text-primary-400">
              <Star className="h-4 w-4" />
            </div>
            <input
              className="input min-w-[240px] flex-1"
              placeholder="Company name to watch…"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
            />
            <button className="btn-primary shrink-0" type="submit">
              <Plus className="h-4 w-4" />
              Add to watchlist
            </button>
          </form>

          <div className="card">
            {isLoading ? (
              <div className="space-y-3">
                {[0, 1, 2].map((i) => (
                  <div key={i} className="skeleton h-12 w-full" />
                ))}
              </div>
            ) : (
              <WatchlistTable items={data || []} onChanged={mutate} />
            )}
          </div>
        </main>
      </div>
    </ProtectedRoute>
  );
}