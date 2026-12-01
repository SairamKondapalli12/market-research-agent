import { useState } from "react";
import { ArrowRight, Eye, EyeOff, Lock, Mail, User } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useNotifications } from "@/context/NotificationContext";
import { isValidEmail, isValidPassword } from "@/utils/validators";

export default function RegisterForm({ onSuccess }) {
  const { register } = useAuth();
  const { push } = useNotifications();

  const [email, setEmail] = useState("");
  const [fullName, setFullName] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const onSubmit = async (e) => {
    e.preventDefault();
    
    if (!isValidEmail(email)) {
      push("Please enter a valid email.", "error");
      return;
    }
    if (!isValidPassword(password)) {
      push("Password must be at least 8 characters.", "error");
      return;
    }
    if (password !== confirmPassword) {
      push("Passwords do not match.", "error");
      return;
    }

    setSubmitting(true);
    try {
      await register({ email, password, confirm_password: confirmPassword, full_name: fullName });
      push("Account created. Please sign in.", "success");
      onSuccess?.();
    } catch (err) {
      const msg = err?.response?.data?.detail || "Registration failed.";
      push(msg, "error");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div>
        <label className="label">Full name</label>
        <div className="relative">
          <User className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-onyx-400" />
          <input
            className="input pl-10"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Jane Doe"
            autoComplete="name"
          />
        </div>
      </div>

      <div>
        <label className="label">Email</label>
        <div className="relative">
          <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-onyx-400" />
          <input
            className="input pl-10"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            required
          />
        </div>
      </div>

      <div>
        <label className="label">Password</label>
        <div className="relative">
          <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-onyx-400" />
          <input
            className="input px-10"
            type={showPw ? "text" : "password"}
            autoComplete="new-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Min. 8 characters"
            required
          />
          <button
            type="button"
            onClick={() => setShowPw((v) => !v)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-onyx-400 hover:text-onyx-700 dark:hover:text-onyx-200"
            aria-label={showPw ? "Hide password" : "Show password"}
          >
            {showPw ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
        </div>
        <p className="field-hint">Use at least 8 characters.</p>
      </div>

      <div>
        <label className="label">Confirm Password</label>
        <div className="relative">
          <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-onyx-400" />
          <input
            className="input pl-10"
            type={showPw ? "text" : "password"}
            autoComplete="new-password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="Repeat your password"
            required
          />
        </div>
      </div>

      <button className="btn-primary group w-full mt-2" disabled={submitting}>
        {submitting ? "Creating account..." : "Create account"}
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
      </button>
    </form>
  );
}