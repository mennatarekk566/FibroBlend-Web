import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { login } from "../api.js";
import { saveUser } from "../auth.js";

// The login page. Patients and doctors use the same form; the API tells us
// the role, and that decides which home page opens.
export default function Login() {
  const navigate = useNavigate();
  const [userName, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setBusy(true);

    try {
      const user = await login(userName, password);
      saveUser(user);
      navigate(user.role === "Doctor" ? "/doctor/patients" : "/patient/overview");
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
        <div className="auth-hero">
          <img src="/liver.png" alt="" />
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
            <label htmlFor="userName">Username</label>
            <input
              id="userName"
              className="input"
              placeholder="Enter your username"
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              autoComplete="username"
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

          <p className="auth-foot">
            New patient? <Link to="/register">Create an account</Link>
          </p>

          <div className="notice notice-info mt-16">
            After login, you are taken to the Patient or Doctor home page, depending on your role.
          </div>
        </form>
      </div>
    </div>
  );
}
