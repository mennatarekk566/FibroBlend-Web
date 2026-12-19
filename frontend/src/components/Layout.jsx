import { Link, NavLink, useNavigate } from "react-router-dom";
import { getUser, logout } from "../auth.js";
import Icon from "./Icon.jsx";

const patientLinks = [
  { to: "/patient/overview", label: "Overview", icon: "home" },
  { to: "/patient/new-analysis", label: "New Analysis", icon: "upload" },
  { to: "/patient/history", label: "Health History", icon: "heart" },
  { to: "/patient/my-doctor", label: "My Doctor", icon: "user" },
  { to: "/patient/chat", label: "Chat", icon: "chat" },
];

const doctorLinks = [
  { to: "/doctor/patients", label: "My Patients", icon: "users" },
  { to: "/doctor/messages", label: "Messages", icon: "message" },
];

// The frame around every screen after login: dark sidebar, top bar, page body.
export default function Layout({ role, children }) {
  const navigate = useNavigate();
  const user = getUser();
  const links = role === "Doctor" ? doctorLinks : patientLinks;
  const name = user?.fullName || (role === "Doctor" ? "Dr. Omar Nabil" : "Asmaa Shalapy");
  const initial = name.replace("Dr. ", "").charAt(0).toUpperCase();

  function handleLogout() {
    logout();
    navigate("/login");
  }

  return (
    <div className="app">
      <aside className="sidebar">
        <Link to={role === "Doctor" ? "/doctor/patients" : "/patient/overview"}>
          <img className="sidebar-logo" src="/logo.png" alt="FibroBlend" />
        </Link>

        <nav className="nav">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) => "nav-item" + (isActive ? " active" : "")}
            >
              <Icon name={link.icon} />
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-foot">
          <button
            className="nav-item"
            onClick={handleLogout}
            style={{ background: "none", border: 0, width: "100%", cursor: "pointer", textAlign: "left" }}
          >
            <Icon name="logout" />
            Log out
          </button>
          <p className="sidebar-tagline">Smarter Care. Healthier Tomorrow.</p>
        </div>
      </aside>

      <div className="main">
        <div className="topbar">
          <span className="role-chip">{role === "Doctor" ? "Doctor" : "Patient"}</span>
          <span className="avatar">{initial}</span>
          <span className="hello">Hello, {name}</span>
        </div>
        <div className="page">{children}</div>
      </div>
    </div>
  );
}
