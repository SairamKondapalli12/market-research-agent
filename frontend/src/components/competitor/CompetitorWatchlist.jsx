import { useState } from "react";
import { watchlistService } from "@/services/watchlistService";
import { useNotifications } from "@/context/NotificationContext";

export default function CompetitorWatchlist({ competitor }) {
  const { push } = useNotifications();
  const [loading, setLoading] = useState(false);
  const [added, setAdded] = useState(false);

  const add = async () => {
    if (!competitor) return;
    setLoading(true);
    try {
      await watchlistService.add({
        company_name: competitor.name,
        monitoring_frequency: "weekly",
      });
      push("Added to watchlist.", "success");
      setAdded(true);
    } catch (err) {
      const msg = err?.response?.data?.detail || "Failed to add to watchlist.";
      push(msg, "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      className="btn-secondary"
      onClick={add}
      disabled={loading || added}
    >
      {added ? "Watching" : loading ? "Adding..." : "Add to Watchlist"}
    </button>
  );
}