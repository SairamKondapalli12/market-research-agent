import Link from "next/link";
import { FileText, Plus, Star } from "lucide-react";

export default function QuickActions() {
  return (
    <div className="flex flex-wrap gap-2">
      <Link href="/research/new" className="btn-primary">
        <Plus className="h-4 w-4" />
        New Research
      </Link>
      <Link href="/reports" className="btn-secondary">
        <FileText className="h-4 w-4" />
        Reports
      </Link>
      <Link href="/watchlist" className="btn-secondary">
        <Star className="h-4 w-4" />
        Watchlist
      </Link>
    </div>
  );
}