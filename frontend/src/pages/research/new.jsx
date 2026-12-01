import Navbar from "@/components/common/Navbar";
import Sidebar from "@/components/common/Sidebar";
import ProtectedRoute from "@/components/auth/ProtectedRoute";
import PageHeader from "@/components/common/PageHeader";
import ResearchForm from "@/components/research/ResearchForm";
import AgentPreview from "@/components/research/AgentPreview";

export default function NewResearchPage() {
  return (
    <ProtectedRoute>
      <Navbar />
      <div className="page-shell flex gap-6 py-8">
        <Sidebar />
        <main className="min-w-0 flex-1 space-y-6">
          <PageHeader
            title="Start New Research"
            subtitle="Enter a company and we'll handle the rest."
          />
          <div className="grid gap-6 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <ResearchForm />
            </div>
            <div>
              <AgentPreview />
            </div>
          </div>
        </main>
      </div>
    </ProtectedRoute>
  );
}