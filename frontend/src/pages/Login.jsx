import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { login } from "../api.js";
import { saveUser } from "../auth.js";

// The login page. Patients and doctors use the same form; the API tells us
// the role, and that decides which home page opens.
export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setBusy(true);

    try {
      const user = await login(email, password);
      saveUser(user);
      navigate(user.role === "Doctor" ? "/doctor/patients" : "/onboarding");
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="auth">
      <div className="auth-left">
        <img className="auth-logo" src="/logo.png" alt="FibroBlend" />
        {/* The picture on the left: a realistic liver inside a teal ring,
            with a soft teal circle behind it and small teal plus marks around it. */}
        <div className="auth-hero">
          <div className="hero-art">
            <svg className="hero-lines" viewBox="0 0 600 380" aria-hidden="true">
              {/* soft teal circle behind the liver */}
              <circle cx="292" cy="152" r="98" fill="#2f9a95" opacity="0.13" />

              {/* the tilted teal ring, drawn behind the liver */}
              <g transform="rotate(20 295 215)">
                <ellipse cx="295" cy="215" rx="160" ry="66" fill="none" stroke="#2f9a95" strokeWidth="14" opacity="0.5" />
              </g>

              {/* the small plus marks around the picture */}
              {[
                [144, 90],
                [369, 55],
                [435, 77],
                [146, 294],
                [447, 302],
              ].map(([x, y]) => (
                <g key={x + "-" + y} stroke="#2f9a95" strokeWidth="4.5" strokeLinecap="round" opacity="0.85">
                  <line x1={x - 9} y1={y} x2={x + 9} y2={y} />
                  <line x1={x} y1={y - 9} x2={x} y2={y + 9} />
                </g>
              ))}
            </svg>

            <img className="hero-liver" src="/liver-hero-v2.png" alt="" />
          </div>
        </div>
        <h1 className="auth-title">
          Liver fibrosis staging
          <br />
          from blood tests and
          <br />
          ultrasound.
        </h1>
        <p className="auth-text">
          A web-based decision-support system that analyzes your laboratory values and ultrasound image, and keeps your
          results and follow-up in one place.
        </p>
        <p className="auth-tagline">Smarter Care. Healthier Tomorrow.</p>
      </div>

      <div className="auth-right">
        <form className="auth-card" onSubmit={handleSubmit}>
          <h1>Log in</h1>
          <p className="sub">Patients and doctors use the same login page.</p>

          <div className="field">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              className="input"
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
              required
            />
          </div>

          <div className="field">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              className="input"
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              required
            />
          </div>

          {error && <div className="form-error">{error}</div>}

          <div className="mt-22">
            <button className="btn btn-block" type="submit" disabled={busy}>
              {busy ? "Logging in..." : "Log in"}
            </button>
          </div>

          <div className="notice notice-info mt-16">
            After login, you are taken to the Patient or Doctor home page, depending on your role.
          </div>
        </form>
      </div>
    </div>
  );
}
