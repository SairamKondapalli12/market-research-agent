import Link from "next/link";
import { ArrowUpRight, Globe, Users } from "lucide-react";

export default function CompetitiveLandscape({ competitors = [] }) {
  if (!competitors.length) {
    return (
      <section className="card">
        <header className="card-section-title">
          <Users className="h-4 w-4 text-primary-600" />
          <span>Competitive Landscape</span>
        </header>
        <p className="text-sm text-onyx-500">No competitors discovered.</p>
      </section>
    );
  }

  return (
    <section className="card">
      <header className="card-section-title">
        <Users className="h-4 w-4 text-primary-600" />
        <span>Competitive Landscape</span>
        <span className="badge-neutral ml-auto">{competitors.length}</span>
      </header>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {competitors.map((c) => (
          <div
            key={c.id || c.name}
            className="group rounded-xl border border-onyx-200/70 bg-white p-4 transition-all hover:-translate-y-0.5 hover:border-primary-300 hover:shadow-lift dark:border-onyx-800 dark:bg-onyx-900 dark:hover:border-primary-800"
          >
            <div className="flex items-start justify-between gap-2">
              <p className="font-semibold text-onyx-900 dark:text-white">{c.name}</p>
              {c.is_direct && <span className="badge-primary">Direct</span>}
            </div>
            {c.website && (
              <a
                className="mt-1 inline-flex items-center gap-1 text-xs text-primary-600 hover:text-primary-700 dark:text-primary-400"
                href={c.website.startsWith("http") ? c.website : `https://${c.website}`}
                target="_blank"
                rel="noreferrer"
              >
                <Globe className="h-3 w-3" />
                {c.website}
              </a>
            )}
            {c.description && (
              <p className="mt-3 line-clamp-3 text-xs leading-relaxed text-onyx-600 dark:text-onyx-400">
                {c.description}
              </p>
            )}
            {c.id && (
              <Link
                href={`/competitors/${c.id}`}
                className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-primary-600 hover:text-primary-700"
              >
                Details
                <ArrowUpRight className="h-3 w-3" />
              </Link>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}