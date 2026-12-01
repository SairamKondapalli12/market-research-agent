import { DollarSign, TrendingUp } from "lucide-react";
import FundingTimeline from "./FundingTimeline";
import InvestorList from "./InvestorList";
import ValuationChart from "./ValuationChart";

export default function FinancialPanel({ financials = [] }) {
  if (!financials.length) {
    return (
      <section className="card">
        <header className="card-section-title">
          <DollarSign className="h-4 w-4 text-primary-600" />
          <span>Financial Profile</span>
        </header>
        <p className="text-sm text-onyx-500 dark:text-onyx-400">
          No financial data available.
        </p>
      </section>
    );
  }

  return (
    <section className="card">
      <header className="card-section-title">
        <DollarSign className="h-4 w-4 text-primary-600" />
        <span>Financial Profile</span>
        <span className="badge-neutral ml-auto">{financials.length}</span>
      </header>

      <div className="space-y-6">
        {financials.map((f) => (
          <div
            key={f.company}
            className="rounded-xl border border-onyx-200/70 p-5 dark:border-onyx-800"
          >
            <div className="flex flex-wrap items-start justify-between gap-2">
              <p className="text-base font-semibold text-onyx-900 dark:text-white">
                {f.company}
              </p>
              {f.total_raised && (
                <span className="badge-success">
                  <TrendingUp className="h-3 w-3" />
                  {f.total_raised} raised
                </span>
              )}
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              <div className="rounded-lg bg-onyx-50 px-3 py-2 dark:bg-onyx-950/50">
                <p className="text-[10px] uppercase tracking-wider text-onyx-500">
                  Total Raised
                </p>
                <p className="mt-0.5 text-sm font-semibold text-onyx-900 dark:text-white">
                  {f.total_raised || "—"}
                </p>
              </div>
              <div className="rounded-lg bg-onyx-50 px-3 py-2 dark:bg-onyx-950/50">
                <p className="text-[10px] uppercase tracking-wider text-onyx-500">
                  Latest Valuation
                </p>
                <p className="mt-0.5 text-sm font-semibold text-onyx-900 dark:text-white">
                  {f.latest_valuation || "—"}
                </p>
              </div>
              <div className="rounded-lg bg-onyx-50 px-3 py-2 dark:bg-onyx-950/50">
                <p className="text-[10px] uppercase tracking-wider text-onyx-500">
                  Est. Revenue
                </p>
                <p className="mt-0.5 text-sm font-semibold text-onyx-900 dark:text-white">
                  {f.estimated_revenue || "—"}
                </p>
              </div>
            </div>

            {f.summary && (
              <p className="mt-3 text-sm leading-relaxed text-onyx-600 dark:text-onyx-400">
                {f.summary}
              </p>
            )}

            {f.funding_rounds && f.funding_rounds.length > 0 && (
              <div className="mt-4">
                <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-onyx-500">
                  Funding Timeline
                </p>
                <FundingTimeline rounds={f.funding_rounds} />
              </div>
            )}

            {f.funding_rounds && f.funding_rounds.length > 0 && (
              <div className="mt-5">
                <ValuationChart profile={f} />
              </div>
            )}

            {f.investors && f.investors.length > 0 && (
              <div className="mt-5">
                <InvestorList investors={f.investors} />
              </div>
            )}

            {f.financial_signals && f.financial_signals.length > 0 && (
              <ul className="mt-4 space-y-1">
                {f.financial_signals.map((s, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2 text-xs text-onyx-600 dark:text-onyx-400"
                  >
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-primary-500" />
                    {s}
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}