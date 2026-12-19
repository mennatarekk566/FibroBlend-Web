import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

// Who is logged in is kept in the browser (localStorage) after a successful login.
const KEY = "fibroblend.user";

export function getUser() {
  try {
    return JSON.parse(localStorage.getItem(KEY) || "null");
  } catch {
    return null;
  }
}

export function saveUser(user) {
  localStorage.setItem(KEY, JSON.stringify(user));
}

export function logout() {
  localStorage.removeItem(KEY);
}

// Every screen calls this. Without a login it goes to the login page;
// with the wrong role it goes to that role's home page.
export function useRequireRole(role) {
  const navigate = useNavigate();
  const user = getUser();

  useEffect(() => {
    if (!user) {
      navigate("/login", { replace: true });
    } else if (role && user.role !== role) {
      navigate(user.role === "Doctor" ? "/doctor/patients" : "/patient/overview", { replace: true });
    }
  }, [navigate, role, user]);

  return user;
}
