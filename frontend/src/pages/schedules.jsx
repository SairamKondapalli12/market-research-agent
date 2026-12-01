import Navbar from "@/components/common/Navbar";
import Sidebar from "@/components/common/Sidebar";
import ProtectedRoute from "@/components/auth/ProtectedRoute";
import PageHeader from "@/components/common/PageHeader";
import ScheduleForm from "@/components/schedules/ScheduleForm";
import ScheduleTable from "@/components/schedules/ScheduleTable";
import { useSchedules } from "@/hooks/useSchedules";

export default function SchedulesPage() {
  const { schedules, isLoading, mutate } = useSchedules();

  return (
    <ProtectedRoute>
      <Navbar />
      <div className="page-shell flex gap-6 py-8">
        <Sidebar />
        <main className="min-w-0 flex-1 space-y-6">
          <PageHeader
            title="Scheduled Research"
            subtitle="Automatically re-run research on a cadence."
          />
          <ScheduleForm onCreated={mutate} />
          <div className="card">
            {isLoading ? (
              <div className="space-y-3">
                {[0, 1, 2].map((i) => (
                  <div key={i} className="skeleton h-12 w-full" />
                ))}
              </div>
            ) : (
              <ScheduleTable items={schedules} onChanged={mutate} />
            )}
          </div>
        </main>
      </div>
    </ProtectedRoute>
  );
}