import { useState } from "react";
import { useRouter } from "next/router";
import { Search, Sparkles } from "lucide-react";
import { researchService } from "@/services/researchService";
import { useNotifications } from "@/context/NotificationContext";

export default function ResearchForm() {
  const router = useRouter();
  const { push } = useNotifications();
  const [companyName, setCompanyName] = useState("");
  const [industry, setIndustry] = useState("");
  const [depth, setDepth] = useState("standard");
  const [known, setKnown] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!companyName.trim()) {
      push("Company name is required.", "error");
      return;
    }
    setSubmitting(true);
    try {
      const payload = {
        company_name: companyName.trim(),
        industry: industry.trim() || undefined,
        research_depth: depth,
        known_competitors: known
          ? known.split(",").map((s) => s.trim()).filter(Boolean)
          : undefined,
      };
      const req = await researchService.create(payload);
      push("Research started.", "success");
      router.push(`/research/${req.id}/progress`);
    } catch (err) {
      push(err?.response?.data?.detail || "Failed to start research.", "error");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={onSubmit} className="card space-y-5">
      <div>
        <label className="label">Company name *</label>
        <input
          className="input"
          value={companyName}
          onChange={(e) => setCompanyName(e.target.value)}
          placeholder="e.g., OpenAI"
          autoFocus
          required
        />
        <p className="field-hint">
          We'll discover competitors and gather recent intelligence.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="label">Industry</label>
          <input
            className="input"
            value={industry}
            onChange={(e) => setIndustry(e.target.value)}
            placeholder="e.g., Artificial Intelligence"
          />
        </div>
        <div>
          <label className="label">Depth</label>
          <select
            className="input"
            value={depth}
            onChange={(e) => setDepth(e.target.value)}
          >
            <option value="quick">Quick — fastest</option>
            <option value="standard">Standard — balanced</option>
            <option value="deep">Deep — max coverage</option>
          </select>
        </div>
      </div>

      <div>
        <label className="label">Known competitors</label>
        <input
          className="input"
          value={known}
          onChange={(e) => setKnown(e.target.value)}
          placeholder="Anthropic, Google DeepMind"
        />
        <p className="field-hint">Optional, comma-separated.</p>
      </div>

      <button className="btn-primary group w-full" disabled={submitting}>
        {submitting ? "Starting…" : "Start Research"}
        {submitting ? (
          <Sparkles className="h-4 w-4 animate-pulse" />
        ) : (
          <Search className="h-4 w-4 transition-transform group-hover:scale-110" />
        )}
      </button>
    </form>
  );
}