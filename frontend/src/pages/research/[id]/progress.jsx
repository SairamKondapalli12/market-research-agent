import { useRouter } from "next/router";
import { ArrowRight, Clock, RefreshCw } from "lucide-react";
import Navbar from "@/components/common/Navbar";
import Sidebar from "@/components/common/Sidebar";
import ProtectedRoute from "@/components/auth/ProtectedRoute";
import PageHeader from "@/components/common/PageHeader";
import ProgressBar from "@/components/research/ProgressBar";
import AgentActivityPanel from "@/components/research/AgentActivityPanel";
import AgentStatusCard from "@/components/research/AgentStatusCard";
import ResearchStatsBar from "@/components/research/ResearchStatsBar";
import ResearchTimeline from "@/components/research/ResearchTimeline";
import { useResearch } from "@/hooks/useResearch";
import { useAgentLog } from "@/hooks/useAgentLog";

export default function ResearchProgressPage() {
  const router = useRouter();
  const { id } = router.query;
  const { request, isLoading } = useResearch(id);
  const { logs, agents, elapsed } = useAgentLog(id, request);

  if (isLoading || !request) {
    return (
      <ProtectedRoute>
        <Navbar />
        <div className="page-shell flex gap-6 py-8">
          <Sidebar />
          <main className="min-w-0 flex-1">
            <div className="card">
              <p className="text-sm text-onyx-500">Loading research…</p>
            </div>
          </main>
        </div>
      </ProtectedRoute>
    );
  }

  const isLive = request.status === "processing";
  const isComplete = request.status === "completed";

  return (
    <ProtectedRoute>
      <Navbar />
      <div className="page-shell flex gap-6 py-8">
        <Sidebar />
        <main className="min-w-0 flex-1 space-y-6">
          <PageHeader
            title={request.company_name}
            subtitle={
              isComplete
                ? "Report ready."
                : isLive
                ? "Agents are working on your request."
                : "Preparing research…"
            }
            actions={
              isComplete && (
                <button
                  className="btn-primary group"
                  onClick={() => router.push(`/research/${id}/report`)}
                >
                  View Report
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </button>
              )
            }
          />

          <ResearchStatsBar
            elapsed={elapsed}
            sources={request.sources_count || 0}
            events={request.events_count || 0}
            status={request.status}
          />

          <div className="card">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-sm font-semibold text-onyx-900 dark:text-white">
                Overall Progress
              </h2>
              <span className="flex items-center gap-1.5 text-xs text-onyx-500">
                <Clock className="h-3.5 w-3.5" />
                {isLive ? "Live" : isComplete ? "Finished" : "Queued"}
              </span>
            </div>
            <ProgressBar value={request.progress} />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {agents.map((agent, i) => (
              <AgentStatusCard key={agent.id} agent={agent} index={i} />
            ))}
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <AgentActivityPanel logs={logs} live={isLive} />
            </div>
            <div>
              <ResearchTimeline agents={agents} />
            </div>
          </div>

          {request.status === "failed" && (
            <div className="card border-danger-500/30 bg-danger-50/30 dark:border-danger-500/20 dark:bg-danger-500/5">
              <div className="flex items-start gap-3">
                <RefreshCw className="h-5 w-5 shrink-0 text-danger-600" />
                <div>
                  <p className="text-sm font-semibold text-danger-900 dark:text-danger-300">
                    Research failed
                  </p>
                  <p className="mt-1 text-xs text-danger-700 dark:text-danger-400">
                    {request.error_message || "Unknown error."}
                  </p>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </ProtectedRoute>
  );
}