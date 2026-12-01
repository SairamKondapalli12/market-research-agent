import { useMemo, useState } from "react";
import Link from "next/link";
import { Globe, Search, Users } from "lucide-react";
import Navbar from "@/components/common/Navbar";
import Sidebar from "@/components/common/Sidebar";
import ProtectedRoute from "@/components/auth/ProtectedRoute";
import PageHeader from "@/components/common/PageHeader";
import EmptyState from "@/components/common/EmptyState";
import { useCompetitors } from "@/hooks/useCompetitors";

export default function CompetitorsPage() {
  const { competitors, isLoading } = useCompetitors();
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    if (!query.trim()) return competitors;
    const q = query.toLowerCase();
    return competitors.filter(
      (c) =>
        c.name?.toLowerCase().includes(q) ||
        c.website?.toLowerCase().includes(q)
    );
  }, [competitors, query]);

  return (
    <ProtectedRoute>
      <Navbar />
      <div className="page-shell flex gap-6 py-8">
        <Sidebar />
        <main className="min-w-0 flex-1 space-y-6">
          <PageHeader
            title="Competitors"
            subtitle="All companies discovered across your research."
            actions={
              <Link href="/research/new" className="btn-primary">
                Discover more
              </Link>
            }
          />

          <div className="relative max-w-md">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-onyx-400" />
            <input
              className="input pl-10"
              placeholder="Search competitors…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>

          {isLoading ? (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <div key={i} className="skeleton h-36 w-full rounded-2xl" />
              ))}
            </div>
          ) : !filtered.length ? (
            <div className="card">
              <EmptyState
                icon={Users}
                title={query ? "No matching competitors" : "No competitors discovered"}
                description={
                  query
                    ? "Try a different search term."
                    : "Run a research to discover competitors automatically."
                }
                action={!query && { label: "Start Research", href: "/research/new" }}
              />
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((c) => (
                <Link
                  key={c.id || c.name}
                  href={c.id ? `/competitors/${c.id}` : "#"}
                  className="card-hover group block"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="truncate font-semibold text-onyx-900 transition-colors group-hover:text-primary-600 dark:text-white">
                        {c.name}
                      </p>
                      {c.website && (
                        <p className="mt-0.5 flex items-center gap-1 truncate text-xs text-onyx-500">
                          <Globe className="h-3 w-3" />
                          {c.website}
                        </p>
                      )}
                    </div>
                    {c.is_direct && <span className="badge-primary shrink-0">Direct</span>}
                  </div>
                  {c.description && (
                    <p className="mt-3 line-clamp-3 text-sm text-onyx-600 dark:text-onyx-400">
                      {c.description}
                    </p>
                  )}
                </Link>
              ))}
            </div>
          )}
        </main>
      </div>
    </ProtectedRoute>
  );
}