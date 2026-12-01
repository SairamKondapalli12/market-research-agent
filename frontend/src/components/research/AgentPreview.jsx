import {
  Activity,
  DollarSign,
  FileText,
  Search,
  Sparkles,
} from "lucide-react";

const AGENTS = [
  {
    icon: Sparkles,
    name: "Manager",
    desc: "Orchestrates the workflow",
  },
  {
    icon: Search,
    name: "Researcher",
    desc: "Searches & scrapes the web",
  },
  {
    icon: Activity,
    name: "Analyst",
    desc: "Classifies events & builds SWOT",
  },
  {
    icon: Activity,
    name: "Sentiment",
    desc: "Scores market perception",
  },
  {
    icon: DollarSign,
    name: "Financial",
    desc: "Extracts funding & valuations",
  },
  {
    icon: FileText,
    name: "Report Writer",
    desc: "Composes the final report",
  },
];

export default function AgentPreview() {
  return (
    <div className="card">
      <h2 className="card-section-title">Agent Crew</h2>
      <ul className="space-y-3">
        {AGENTS.map((a, i) => (
          <li key={a.name} className="flex items-start gap-3">
            <div className="relative">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 text-white shadow-glow-sm">
                <a.icon className="h-4 w-4" strokeWidth={2.5} />
              </div>
              <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-onyx-950 text-[9px] font-bold text-white ring-2 ring-white dark:ring-onyx-900">
                {i + 1}
              </span>
            </div>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-onyx-900 dark:text-white">
                {a.name}
              </p>
              <p className="text-xs text-onyx-500 dark:text-onyx-400">
                {a.desc}
              </p>
            </div>
          </li>
        ))}
      </ul>

      <div className="mt-5 rounded-lg border border-primary-200 bg-primary-50/50 p-3 dark:border-primary-900 dark:bg-primary-950/30">
        <p className="text-xs leading-relaxed text-primary-900 dark:text-primary-200">
          <strong className="font-semibold">Note:</strong> Agents work
          sequentially. The Sentiment agent can be disabled in{" "}
          <code className="font-mono text-[10px]">.env</code> if not needed.
        </p>
      </div>
    </div>
  );
}