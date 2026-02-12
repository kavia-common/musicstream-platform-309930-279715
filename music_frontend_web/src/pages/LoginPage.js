import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../state/auth";

// PUBLIC_INTERFACE
export function LoginPage() {
  /** Login form. */
  const { login } = useAuth();
  const nav = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e) {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      await login(email, password);
      nav("/");
    } catch (err) {
      setError(err.message || "Login failed");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="ms-card">
      <h1 className="ms-title">Sign in</h1>
      <p className="ms-subtitle">Welcome back. Stream your music.</p>

      <form onSubmit={submit}>
        <div className="ms-field">
          <div className="ms-label">Email</div>
          <input className="ms-input" value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>

        <div className="ms-field">
          <div className="ms-label">Password</div>
          <input
            className="ms-input"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <div className="ms-row">
          <button className="ms-btn" type="submit" disabled={busy}>
            {busy ? "Signing in..." : "Sign in"}
          </button>
          <Link to="/signup" className="ms-pill">
            Create account
          </Link>
        </div>

        {error ? <div className="ms-error">{error}</div> : null}
      </form>
    </div>
  );
}
