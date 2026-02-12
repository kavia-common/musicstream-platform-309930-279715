import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../state/auth";

// PUBLIC_INTERFACE
export function SignupPage() {
  /** Signup form. */
  const { signup } = useAuth();
  const nav = useNavigate();

  const [displayName, setDisplayName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e) {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      await signup(email, password, displayName);
      nav("/");
    } catch (err) {
      setError(err.message || "Signup failed");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="ms-card">
      <h1 className="ms-title">Create account</h1>
      <p className="ms-subtitle">Start building playlists in seconds.</p>

      <form onSubmit={submit}>
        <div className="ms-field">
          <div className="ms-label">Display name</div>
          <input className="ms-input" value={displayName} onChange={(e) => setDisplayName(e.target.value)} />
        </div>

        <div className="ms-field">
          <div className="ms-label">Email</div>
          <input className="ms-input" value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>

        <div className="ms-field">
          <div className="ms-label">Password (min 8 chars)</div>
          <input
            className="ms-input"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <div className="ms-row">
          <button className="ms-btn" type="submit" disabled={busy}>
            {busy ? "Creating..." : "Create"}
          </button>
          <Link to="/login" className="ms-pill">
            Already have an account?
          </Link>
        </div>

        {error ? <div className="ms-error">{error}</div> : null}
      </form>
    </div>
  );
}
