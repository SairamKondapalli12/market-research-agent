import { Activity, FileText, Star, Zap } from "lucide-react";
import StatCard from "@/components/common/StatCard";

export default function OverviewCards({ stats }) {
  const cards = [
    { key: "totalReports", label: "Total Reports", icon: FileText, accent: "primary" },
    { key: "activeResearch", label: "Active Research", icon: Activity, accent: "warning" },
    { key: "watchlistItems", label: "Watchlist Items", icon: Star, accent: "success" },
    { key: "significantEvents", label: "Significant Events", icon: Zap, accent: "danger" },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {cards.map((c) => (
        <StatCard
          key={c.key}
          icon={c.icon}
          label={c.label}
          value={stats[c.key]}
          accent={c.accent}
        />
      ))}
    </div>
  );
}