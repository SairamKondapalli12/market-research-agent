import { useState } from "react";
import { Bell } from "lucide-react";
import api from "@/services/api";
import { useNotifications } from "@/context/NotificationContext";

export default function NotificationPrefs({ user }) {
  const { push } = useNotifications();
  const [enabled, setEnabled] = useState(user?.email_notifications ?? true);
  const [saving, setSaving] = useState(false);

  const save = async () => {
    setSaving(true);
    try {
      await api.put("/settings", { email_notifications: enabled });
      push("Preferences updated.", "success");
    } catch {
      push("Failed to update preferences.", "error");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="card">
      <h3 className="card-section-title">
        <Bell className="h-4 w-4 text-primary-600" />
        <span>Notifications</span>
      </h3>
      <label className="flex cursor-pointer items-center gap-3">
        <input
          type="checkbox"
          checked={enabled}
          onChange={(e) => setEnabled(e.target.checked)}
          className="h-4 w-4 rounded border-onyx-300 text-primary-600 focus:ring-primary-500"
        />
        <span className="text-sm text-onyx-700 dark:text-onyx-300">
          Email me when a research report is ready
        </span>
      </label>
      <button className="btn-primary mt-4" onClick={save} disabled={saving}>
        {saving ? "Saving…" : "Save preferences"}
      </button>
    </div>
  );
}