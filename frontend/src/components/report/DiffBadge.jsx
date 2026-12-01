import Link from "next/link";
import { GitCompare } from "lucide-react";

export default function DiffBadge({ reportId, significance = 0 }) {
  const color =
    significance >= 60
      ? "badge-danger"
      : significance >= 30
      ? "badge-warning"
      : "badge-primary";

  return (
    <Link
      href={`/reports/${reportId}/diff`}
      className={`${color} transition-transform hover:scale-105`}
    >
      <GitCompare className="h-3 w-3" />
      {significance}% change
    </Link>
  );
}