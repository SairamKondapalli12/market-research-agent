import { useState } from "react";
import { User } from "lucide-react";
import api from "@/services/api";
import { useNotifications } from "@/context/NotificationContext";

export default function AccountSettings({ user }) {
  const { push } = useNotifications();
  const [fullName, setFullName] = useState(user?.full_name || "");
  const [password, setPassword] = useState("");
  const [saving, setSaving] = useState(false);

  const save = async () => {
    setSaving(true);
    try {
      const payload = {};
      if (fullName !== user?.full_name) payload.full_name = fullName;
      if (password) payload.password = password;
      if (Object.keys(payload).length) {
        await api.put("/settings", payload);
        push("Account updated.", "success");
      }
      setPassword("");
    } catch {
      push("Failed to update account.", "error");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="card">
      <h3 className="card-section-title">
        <User className="h-4 w-4 text-primary-600" />
        <span>Account</span>
      </h3>
      <div className="space-y-4">
        <div>
          <label className="label">Full name</label>
          <input
            className="input"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
          />
        </div>
        <div>
          <label className="label">New password</label>
          <input
            className="input"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Leave blank to keep current"
          />
        </div>
        <button className="btn-primary" onClick={save} disabled={saving}>
          {saving ? "Saving…" : "Save changes"}
        </button>
      </div>
    </div>
  );
}