// All calls to the ASP.NET Core API live here.
// In development the API runs on port 5099 (see vite.config.js).
// In production the API serves these pages, so the address is empty.
const BASE = import.meta.env.DEV ? "http://localhost:5099" : "";

async function post(path, body) {
  const response = await fetch(BASE + path, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || "Something went wrong. Please try again.");
  }

  return data;
}

export function login(email, password) {
  return post("/api/auth/login", { email, password });
}

export function register(fullName, email, phone, password) {
  return post("/api/auth/register", { fullName, email, phone, password });
}
