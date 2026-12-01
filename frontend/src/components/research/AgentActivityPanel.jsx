import { useEffect, useRef } from "react";
import { Terminal } from "lucide-react";

const AGENT_COLORS = {
  manager: "text-primary-400",
  researcher: "text-cyan-400",
  analyst: "text-violet-400",
  report: "text-emerald-400",
};

const AGENT_LABELS = {
  manager: "MGR",
  researcher: "RSR",
  analyst: "ANL",
  report: "RPT",
};

export default function AgentActivityPanel({ logs = [], live = false }) {
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [logs.length]);

  return (
    <div className="overflow-hidden rounded-xl border border-onyx-800 bg-onyx-950">
      {/* Terminal header */}
      <div className="flex items-center gap-3 border-b border-onyx-800 bg-onyx-900 px-4 py-2.5">
        <div className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-danger-500" />
          <span className="h-2.5 w-2.5 rounded-full bg-warning-500" />
          <span className="h-2.5 w-2.5 rounded-full bg-success-500" />
        </div>
        <div className="ml-2 flex items-center gap-2 text-xs font-medium text-onyx-400">
          <Terminal className="h-3.5 w-3.5" />
          <span className="font-mono">agent-activity.log</span>
        </div>
        {live && (
          <span className="ml-auto flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-wider text-primary-400">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-primary-400" />
            Live
          </span>
        )}
      </div>

      {/* Log stream */}
      <div
        ref={scrollRef}
        className="max-h-80 overflow-y-auto scrollbar-thin px-4 py-3 font-mono text-xs leading-relaxed"
      >
        {logs.length === 0 ? (
          <p className="text-onyx-600">Awaiting agent activity…</p>
        ) : (
          logs.map((log, i) => (
            <div
              key={i}
              className="flex animate-fade-in gap-3 border-b border-onyx-900/50 py-1 last:border-0"
            >
              <span className="shrink-0 text-onyx-600">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span
                className={`shrink-0 font-semibold ${
                  AGENT_COLORS[log.agent] || "text-onyx-400"
                }`}
              >
                [{AGENT_LABELS[log.agent] || "SYS"}]
              </span>
              <span className="flex-1 text-onyx-300">{log.text}</span>
              <span className="shrink-0 text-onyx-600">{log.time}</span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}