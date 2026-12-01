export default function CompetitorDetail({ competitor }) {
  if (!competitor) return null;

  const stats = [
    { label: "Market Share", value: competitor.market_share_estimate },
    { label: "Headquarters", value: competitor.headquarters },
    { label: "Founded", value: competitor.founded_year },
    { label: "Type", value: competitor.is_direct ? "Direct competitor" : "Indirect" },
  ];

  return (
    <div className="card">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-onyx-950 dark:text-white">
            {competitor.name}
          </h1>
          {competitor.website && (
            <a
              href={competitor.website.startsWith("http") ? competitor.website : `https://${competitor.website}`}
              target="_blank"
              rel="noreferrer"
              className="mt-1 inline-block text-sm text-primary-600 hover:text-primary-700 dark:text-primary-400"
            >
              {competitor.website}
            </a>
          )}
        </div>
      </div>

      {competitor.description && (
        <p className="mt-4 text-sm leading-relaxed text-onyx-700 dark:text-onyx-300">
          {competitor.description}
        </p>
      )}

      <dl className="mt-6 grid gap-4 border-t border-onyx-200 pt-6 sm:grid-cols-4 dark:border-onyx-800">
        {stats.map((s) => (
          <div key={s.label}>
            <dt className="text-[11px] font-medium uppercase tracking-wider text-onyx-500">
              {s.label}
            </dt>
            <dd className="mt-1 text-sm font-medium text-onyx-900 dark:text-white">
              {s.value || "—"}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}