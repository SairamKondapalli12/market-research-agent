import { UserCheck } from "lucide-react";

export default function InvestorList({ investors = [] }) {
  if (!investors.length) return null;
  return (
    <div>
      <div className="mb-2 flex items-center gap-2">
        <UserCheck className="h-3.5 w-3.5 text-primary-600" />
        <p className="text-xs font-semibold uppercase tracking-wider text-onyx-500">
          Investors
        </p>
      </div>
      <div className="flex flex-wrap gap-1.5">
        {investors.map((inv, i) => (
          <span key={i} className="badge-neutral">
            {inv}
          </span>
        ))}
      </div>
    </div>
  );
}