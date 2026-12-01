import { useState } from "react";
import { Calendar, Plus } from "lucide-react";
import { scheduleService } from "@/services/scheduleService";
import { useNotifications } from "@/context/NotificationContext";

export default function ScheduleForm({ onCreated }) {
  const { push } = useNotifications();
  const [companyName, setCompanyName] = useState("");
  const [industry, setIndustry] = useState("");
  const [frequency, setFrequency] = useState("weekly");
  const [depth, setDepth] = useState("standard");
  const [submitting, setSubmitting] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    if (!companyName.trim()) {
      push("Company name is required.", "error");
      return;
    }
    setSubmitting(true);
    try {
      await scheduleService.create({
        company_name: companyName.trim(),
        industry: industry.trim() || undefined,
        research_depth: depth,
        frequency,
      });
      push("Schedule created.", "success");
      setCompanyName("");
      setIndustry("");
      onCreated?.();
    } catch (err) {
      push(err?.response?.data?.detail || "Failed to create schedule.", "error");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={submit} className="card space-y-5">
      <header className="card-section-title">
        <Calendar className="h-4 w-4 text-primary-600" />
        <span>New Scheduled Research</span>
      </header>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="label">Company name *</label>
          <input
            className="input"
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
            placeholder="e.g., OpenAI"
            required
          />
        </div>
        <div>
          <label className="label">Industry</label>
          <input
            className="input"
            value={industry}
            onChange={(e) => setIndustry(e.target.value)}
            placeholder="Optional"
          />
        </div>
        <div>
          <label className="label">Frequency</label>
          <select
            className="input"
            value={frequency}
            onChange={(e) => setFrequency(e.target.value)}
          >
            <option value="daily">Daily</option>
            <option value="weekly">Weekly</option>
            <option value="monthly">Monthly</option>
          </select>
        </div>
        <div>
          <label className="label">Research depth</label>
          <select
            className="input"
            value={depth}
            onChange={(e) => setDepth(e.target.value)}
          >
            <option value="quick">Quick</option>
            <option value="standard">Standard</option>
            <option value="deep">Deep</option>
          </select>
        </div>
      </div>

      <button className="btn-primary" disabled={submitting}>
        <Plus className="h-4 w-4" />
        {submitting ? "Creating…" : "Create Schedule"}
      </button>
    </form>
  );
}