import { useState } from "react";
import { Key } from "lucide-react";
import api from "@/services/api";
import { useNotifications } from "@/context/NotificationContext";

export default function ApiKeyManager({ user }) {
  const { push } = useNotifications();
  const [gemini, setGemini] = useState("");
  const [tavily, setTavily] = useState("");
  const [saving, setSaving] = useState(false);

  const save = async () => {
    setSaving(true);
    try {
      await api.put("/settings", {
        gemini_api_key: gemini || undefined,
        tavily_api_key: tavily || undefined,
      });
      push("API keys updated.", "success");
      setGemini("");
      setTavily("");
    } catch {
      push("Failed to update API keys.", "error");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="card">
      <h3 className="card-section-title">
        <Key className="h-4 w-4 text-primary-600" />
        <span>API Keys</span>
      </h3>
      <p className="mb-4 text-xs text-onyx-500 dark:text-onyx-400">
        Optional. Override the workspace defaults with your own keys.
      </p>
      <div className="space-y-4">
        <div>
          <label className="label">Gemini API Key</label>
          <input
            className="input font-mono"
            value={gemini}
            onChange={(e) => setGemini(e.target.value)}
            placeholder={user?.gemini_api_key ? "••••••••" : "AIza…"}
          />
        </div>
        <div>
          <label className="label">Tavily API Key</label>
          <input
            className="input font-mono"
            value={tavily}
            onChange={(e) => setTavily(e.target.value)}
            placeholder={user?.tavily_api_key ? "••••••••" : "tvly-…"}
          />
        </div>
        <button className="btn-primary" onClick={save} disabled={saving}>
          {saving ? "Saving…" : "Save keys"}
        </button>
      </div>
    </div>
  );
}