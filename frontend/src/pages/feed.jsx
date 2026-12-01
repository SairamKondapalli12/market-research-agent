import { useState } from "react";
import useSWR from "swr";
import { Inbox } from "lucide-react";
import Navbar from "@/components/common/Navbar";
import Sidebar from "@/components/common/Sidebar";
import ProtectedRoute from "@/components/auth/ProtectedRoute";
import PageHeader from "@/components/common/PageHeader";
import EmptyState from "@/components/common/EmptyState";
import EventCard from "@/components/feed/EventCard";
import EventFilters from "@/components/feed/EventFilters";
import { feedService } from "@/services/feedService";

export default function FeedPage() {
  const [filters, setFilters] = useState({
    event_type: "",
    company: "",
    min_significance: 1,
  });
  const key = JSON.stringify(filters);
  const { data, isLoading } = useSWR(key, () => feedService.list(filters));

  const events = data || [];

  return (
    <ProtectedRoute>
      <Navbar />
      <div className="page-shell flex gap-6 py-8">
        <Sidebar />
        <main className="min-w-0 flex-1 space-y-6">
          <PageHeader
            title="Intelligence Feed"
            subtitle="Every event detected across your research."
          />

          <div className="card">
            <EventFilters value={filters} onChange={setFilters} />
          </div>

          {isLoading ? (
            <div className="space-y-3">
              {[0, 1, 2, 3].map((i) => (
                <div key={i} className="skeleton h-28 w-full rounded-2xl" />
              ))}
            </div>
          ) : !events.length ? (
            <div className="card">
              <EmptyState
                icon={Inbox}
                title="No events found"
                description="Try adjusting the filters or run more research."
              />
            </div>
          ) : (
            <div className="space-y-3">
              {events.map((e) => (
                <EventCard key={e.id} event={e} />
              ))}
            </div>
          )}
        </main>
      </div>
    </ProtectedRoute>
  );
}