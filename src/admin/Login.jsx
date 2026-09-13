import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { signIn } from "../lib/cms";
import { isCmsConfigured } from "../lib/supabase";

export default function Login() {
  const nav = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setError(""); setLoading(true);
    if (!email.trim() || !password) { setError("Email and password are required."); setLoading(false); return; }
    const res = await signIn(email.trim(), password);
    setLoading(false);
    if (res.error) { setError(res.error); return; }
    nav("/admin", { replace: true });
  };

  return (
    <div className="admin-login-wrap">
      <form className="admin-login-card" onSubmit={submit}>
        <div className="admin-login-brand">
          <strong>LFC IWOROKO</strong>
          <small>Admin Dashboard</small>
        </div>
        <h1>Sign in</h1>
        <p className="admin-login-sub">Manage your church website content.</p>

        {!isCmsConfigured && (
          <div className="admin-alert admin-alert-warn">
            CMS not configured. Add your Supabase credentials to <code>.env</code>.
          </div>
        )}
        {error && <div className="admin-alert admin-alert-error">{error}</div>}

        <label className="admin-field">
          <span>Email</span>
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="admin@lfciworoko.org" required autoComplete="username" />
        </label>
        <label className="admin-field">
          <span>Password</span>
          <div className="admin-pw-field">
            <input type={showPw ? "text" : "password"} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Your password" required autoComplete="current-password" />
            <button type="button" className="admin-pw-toggle" onClick={() => setShowPw(!showPw)} aria-label="Toggle password visibility">
              {showPw ? "Hide" : "Show"}
            </button>
          </div>
        </label>
        <button type="submit" className="admin-btn admin-btn-primary admin-btn-block" disabled={loading}>
          {loading ? "Signing in…" : "Sign In"}
        </button>
      </form>
    </div>
  );
}