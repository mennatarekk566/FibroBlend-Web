import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { register } from "../api.js";
import { saveUser } from "../auth.js";
import AuthHero from "../components/AuthHero.jsx";

// The create-account page for patients.
// It sends the details to the API, the API saves the new patient in the
// database, and then the new account is logged in straight away.
export default function Register() {
  const navigate = useNavigate();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");

  const [errors, setErrors] = useState({});       // one message per field
  const [serverError, setServerError] = useState("");
  const [busy, setBusy] = useState(false);

  // The same rules the server uses, checked here first so the person
  // sees the problem next to the field without waiting for the server.
  function check() {
    const found = {};

    if (fullName.trim().split(/\s+/).filter(Boolean).length < 2)
      found.fullName = "Please enter your first and last name.";

    if (!/^[^@\s]+@gmail\.com$/.test(email.trim().toLowerCase()))
      found.email = "Email must be a Gmail address, for example name@gmail.com.";

    if (!/^\d{8,15}$/.test(phone.trim().replace(/^\+/, "")))
      found.phone = "Enter a phone number using digits only (8 to 15 digits).";

    if (password.length < 8) found.password = "Password must be at least 8 characters.";
    else if (!/[A-Z]/.test(password)) found.password = "Password must contain at least one capital letter.";
    else if (!/[^A-Za-z0-9]/.test(password))
      found.password = "Password must contain at least one special character, for example @ or !";

    return found;
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setServerError("");

    const found = check();
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    setBusy(true);
    try {
      const user = await register(fullName, email, phone, password);
      saveUser(user);
      navigate("/onboarding");
    } catch (err) {
      setServerError(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="auth auth-register">
      <AuthHero />

      <div className="auth-right">
        <form className="auth-card" onSubmit={handleSubmit} noValidate>
          <h1>Create account</h1>
          <p className="sub">Patients can create an account here. Doctors are added by the clinic.</p>

          <div className="field">
            <label htmlFor="fullName">Full name</label>
            <input
              id="fullName"
              className="input"
              type="text"
              placeholder="Your first and last name"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              autoComplete="name"
            />
            {errors.fullName && <div className="field-error">{errors.fullName}</div>}
          </div>

          <div className="field">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              className="input"
              type="email"
              placeholder="name@gmail.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
            />
            {errors.email && <div className="field-error">{errors.email}</div>}
          </div>

          <div className="field">
            <label htmlFor="phone">Phone number</label>
            <input
              id="phone"
              className="input"
              type="tel"
              placeholder="01000000000"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              autoComplete="tel"
            />
            {errors.phone && <div className="field-error">{errors.phone}</div>}
          </div>

          <div className="field">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              className="input"
              type="password"
              placeholder="Create a password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="new-password"
            />
            <div className="small muted" style={{ marginTop: 6 }}>
              At least 8 characters, with one capital letter and one special character.
            </div>
            {errors.password && <div className="field-error">{errors.password}</div>}
          </div>

          {serverError && <div className="form-error">{serverError}</div>}

          <div className="mt-22">
            <button className="btn btn-block" type="submit" disabled={busy}>
              {busy ? "Creating account..." : "Create account"}
            </button>
          </div>

          <p className="auth-foot">
            Already have an account? <Link to="/login">Back to log in</Link>
          </p>
        </form>
      </div>
    </div>
  );
}
