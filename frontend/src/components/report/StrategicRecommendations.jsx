import { Lightbulb } from "lucide-react";

export default function StrategicRecommendations({ data }) {
  const list = data?.recommendations || [];
  if (!list.length) {
    return (
      <section className="card">
        <header className="card-section-title">
          <Lightbulb className="h-4 w-4 text-primary-600" />
          <span>Strategic Recommendations</span>
        </header>
        <p className="text-sm text-onyx-500">No recommendations available.</p>
      </section>
    );
  }
  return (
    <section className="card bg-gradient-to-br from-white to-primary-50/40 dark:from-onyx-900 dark:to-primary-950/20">
      <header className="card-section-title">
        <Lightbulb className="h-4 w-4 text-primary-600" />
        <span>Strategic Recommendations</span>
      </header>
      <ol className="space-y-3">
        {list.map((r, i) => (
          <li key={i} className="flex gap-3">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary-600 text-xs font-semibold text-white">
              {i + 1}
            </span>
            <p className="text-sm leading-relaxed text-onyx-800 dark:text-onyx-200">
              {r}
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}