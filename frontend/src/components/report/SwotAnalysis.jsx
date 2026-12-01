import { AlertTriangle, Lightbulb, Shield, TrendingDown, TrendingUp } from "lucide-react";

const QUADRANTS = [
  { key: "strengths", label: "Strengths", icon: Shield, style: "border-success-500/30 bg-success-50/60 dark:bg-success-500/5", iconColor: "text-success-600", labelColor: "text-success-700 dark:text-success-400" },
  { key: "weaknesses", label: "Weaknesses", icon: TrendingDown, style: "border-danger-500/30 bg-danger-50/60 dark:bg-danger-500/5", iconColor: "text-danger-600", labelColor: "text-danger-700 dark:text-danger-400" },
  { key: "opportunities", label: "Opportunities", icon: Lightbulb, style: "border-primary-500/30 bg-primary-50/60 dark:bg-primary-950/40", iconColor: "text-primary-600", labelColor: "text-primary-700 dark:text-primary-300" },
  { key: "threats", label: "Threats", icon: AlertTriangle, style: "border-warning-500/30 bg-warning-50/60 dark:bg-warning-500/5", iconColor: "text-warning-600", labelColor: "text-warning-700 dark:text-warning-500" },
];

export default function SwotAnalysis({ swot = {} }) {
  const companies = Object.keys(swot);
  if (!companies.length) {
    return (
      <section className="card">
        <header className="card-section-title">
          <TrendingUp className="h-4 w-4 text-primary-600" />
          <span>SWOT Analysis</span>
        </header>
        <p className="text-sm text-onyx-500">No SWOT data available.</p>
      </section>
    );
  }

  return (
    <section className="card">
      <header className="card-section-title">
        <TrendingUp className="h-4 w-4 text-primary-600" />
        <span>SWOT Analysis</span>
      </header>
      <div className="space-y-8">
        {companies.map((name) => {
          const s = swot[name] || {};
          return (
            <div key={name}>
              <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-onyx-700 dark:text-onyx-300">
                {name}
              </h3>
              <div className="grid gap-3 sm:grid-cols-2">
                {QUADRANTS.map((q) => {
                  const Icon = q.icon;
                  return (
                    <div key={q.key} className={`rounded-xl border p-4 ${q.style}`}>
                      <div className="mb-2 flex items-center gap-2">
                        <Icon className={`h-4 w-4 ${q.iconColor}`} />
                        <p className={`text-sm font-semibold ${q.labelColor}`}>{q.label}</p>
                      </div>
                      <ul className="space-y-1.5 pl-5 text-sm text-onyx-700 dark:text-onyx-300">
                        {(s[q.key] || []).map((item, i) => (
                          <li key={i} className="relative">
                            <span className="absolute -left-4 top-2 h-1 w-1 rounded-full bg-onyx-400" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}