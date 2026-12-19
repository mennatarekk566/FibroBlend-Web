import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { register } from "../api.js";
import { saveUser } from "../auth.js";

// The create account page. It creates a patient in the database,
// then opens the patient overview.
export default function Register() {
  const navigate = useNavigate();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setBusy(true);

    try {
      const user = await register(fullName, email, password);
      saveUser(user);
      navigate("/patient/overview");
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
          Create your patient
          <br />
          account.
        </h1>
        <p className="auth-text">Enter your laboratory results and ultrasound image.</p>
        <p className="auth-text">Get an AI-estimated fibrosis stage with a confidence score.</p>
        <p className="auth-text">Follow your history and chat with your doctor.</p>
        <p className="auth-tagline">Smarter Care. Healthier Tomorrow.</p>
      </div>

      <div className="auth-right">
        <form className="auth-card" onSubmit={handleSubmit}>
          <h1>Create account</h1>
          <p className="sub">Enter your basic data to register as a patient.</p>

          <div className="field">
            <label htmlFor="fullName">Full name</label>
            <input
              id="fullName"
              className="input"
              placeholder="Asmaa Shalapy"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              required
            />
          </div>

          <div className="field">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              className={"input" + (error.toLowerCase().includes("email") ? " error" : "")}
              type="email"
              placeholder="yourname@gmail.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
              required
            />
            {error.toLowerCase().includes("email") && <p className="field-error">{error}</p>}
          </div>

          <div className="field">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              className="input"
              type="password"
              placeholder="Choose a password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="new-password"
              required
            />
            <ul className="rules">
              <li className={password.length >= 8 ? "ok" : ""}>At least 8 characters</li>
              <li className={/[A-Z]/.test(password) ? "ok" : ""}>At least one capital letter</li>
              <li className={/[^A-Za-z0-9]/.test(password) ? "ok" : ""}>At least one special character (@ # $ !)</li>
            </ul>
          </div>

          {error && !error.toLowerCase().includes("email") && <div className="form-error">{error}</div>}

          <div className="mt-22">
            <button className="btn btn-block" type="submit" disabled={busy}>
              {busy ? "Creating..." : "Create account"}
            </button>
          </div>

          <p className="auth-foot">
            Already have an account? <Link to="/login">Log in</Link>
          </p>
        </form>
      </div>
    </div>
  );
}
