import { useEffect, useRef, useState } from "react";

const WS_BASE =
  process.env.NEXT_PUBLIC_WS_URL ||
  (typeof window !== "undefined"
    ? `ws://${window.location.hostname}:8000/ws`
    : "ws://localhost:8000/ws");

// ─── All 6 agents in pipeline order ────────────────────────
const AGENT_ORDER = [
  "manager",
  "researcher",
  "analyst",
  "sentiment",
  "financial",
  "report",
];

// Phase thresholds (progress %) where each agent runs
const PHASE_MAP = {
  manager: [0, 15],
  researcher: [15, 45],
  analyst: [50, 65],
  sentiment: [65, 70],
  financial: [70, 78],
  report: [80, 100],
};

const AGENT_LABELS = {
  manager: {
    label: "Manager Agent",
    desc: "Planning research strategy",
  },
  researcher: {
    label: "Researcher Agent",
    desc: "Discovering competitors & sources",
  },
  analyst: {
    label: "Analyst Agent",
    desc: "Extracting events & building SWOT",
  },
  sentiment: {
    label: "Sentiment Agent",
    desc: "Scoring market perception",
  },
  financial: {
    label: "Financial Agent",
    desc: "Extracting funding & valuation",
  },
  report: {
    label: "Report Agent",
    desc: "Composing final report",
  },
};

export function useAgentLog(researchId, backendStatus) {
  const [logs, setLogs] = useState([]);
  const [agents, setAgents] = useState(() =>
    AGENT_ORDER.map((id) => ({
      id,
      ...AGENT_LABELS[id],
      status: "idle",
      progress: 0,
    }))
  );
  const [elapsed, setElapsed] = useState(0);
  const [connected, setConnected] = useState(false);
  const startRef = useRef(null);
  const wsRef = useRef(null);

  // ─── WebSocket subscription ──────────────────────────────
  useEffect(() => {
    if (!researchId || typeof window === "undefined") return;
    const url = `${WS_BASE}/research/${researchId}`;

    let ws;
    try {
      ws = new WebSocket(url);
      wsRef.current = ws;
    } catch {
      return;
    }

    ws.onopen = () => setConnected(true);
    ws.onclose = () => setConnected(false);
    ws.onerror = () => setConnected(false);

    ws.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);
        if (!data.agent) return;

        setLogs((prev) => [
          ...prev,
          {
            agent: data.agent,
            level: data.level || "info",
            text: data.message,
            progress: data.progress,
            time: data.timestamp
              ? new Date(data.timestamp).toLocaleTimeString()
              : "just now",
          },
        ]);

        // Update per-agent status
        setAgents((prev) =>
          prev.map((a) => {
            const [, end] = PHASE_MAP[a.id] || [0, 100];
            const progress = data.progress ?? 0;

            if (data.agent === a.id) {
              return {
                ...a,
                status: "running",
                progress: Math.min(100, progress),
              };
            }
            if (progress >= end && a.id !== data.agent) {
              return { ...a, status: "completed", progress: 100 };
            }
            return a;
          })
        );
      } catch {
        /* ignore malformed frames */
      }
    };

    return () => {
      try {
        ws.close();
      } catch {}
    };
  }, [researchId]);

  // ─── Sync status from backend progress (fallback) ────────
  useEffect(() => {
    if (!backendStatus) return;
    const progress = backendStatus.progress || 0;
    const status = backendStatus.status;

    if (status === "completed") {
      setAgents((prev) =>
        prev.map((a) => ({ ...a, status: "completed", progress: 100 }))
      );
      return;
    }

    if (status === "failed") {
      setAgents((prev) =>
        prev.map((a) =>
          a.status === "running" ? { ...a, status: "idle" } : a
        )
      );
      return;
    }

    if (progress > 0) {
      // Determine which agent is active
      let current = "manager";
      for (const id of AGENT_ORDER) {
        const [start, end] = PHASE_MAP[id];
        if (progress >= start && progress < end) {
          current = id;
          break;
        }
        if (progress >= end) current = id;
      }

      setAgents((prev) =>
        prev.map((a) => {
          const [, end] = PHASE_MAP[a.id];
          if (progress >= end)
            return { ...a, status: "completed", progress: 100 };
          if (a.id === current)
            return { ...a, status: "running", progress };
          return { ...a, status: "idle", progress: 0 };
        })
      );
    }
  }, [backendStatus?.progress, backendStatus?.status]);

  // ─── Elapsed time ticker ────────────────────────────────
  useEffect(() => {
    if (backendStatus?.status === "processing" && !startRef.current) {
      startRef.current = Date.now();
    }
    if (
      backendStatus?.status === "completed" ||
      backendStatus?.status === "failed"
    ) {
      return;
    }
    const iv = setInterval(() => {
      if (startRef.current) {
        setElapsed(Math.floor((Date.now() - startRef.current) / 1000));
      }
    }, 1000);
    return () => clearInterval(iv);
  }, [backendStatus?.status]);

  return { logs, agents, elapsed, connected };
}