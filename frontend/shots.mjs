import puppeteer from "puppeteer";

const patient = { userId: 5, fullName: "Asmaa Shalapy", userName: "asmaa.shalapy", role: "Patient" };
const doctor = { userId: 1, fullName: "Dr. Omar Nabil", userName: "omar.nabil", role: "Doctor" };

const routes = [
  ["login", "/login", null],
  ["register", "/register", null],
  ["patient-overview", "/patient/overview", patient],
  ["new-analysis-1", "/patient/new-analysis", patient],
  ["result", "/patient/result", patient],
  ["report", "/patient/report", patient],
  ["history", "/patient/history", patient],
  ["compare", "/patient/compare", patient],
  ["my-doctor", "/patient/my-doctor", patient],
  ["chat", "/patient/chat", patient],
  ["doctor-patients", "/doctor/patients", doctor],
  ["doctor-messages", "/doctor/messages", doctor],
  ["doctor-record", "/doctor/record", doctor],
  ["doctor-history", "/doctor/history", doctor],
  ["doctor-review", "/doctor/review", doctor],
];

const browser = await puppeteer.launch({ args: ["--no-sandbox", "--disable-dev-shm-usage"] });
const page = await browser.newPage();
await page.setViewport({ width: 1280, height: 900 });
page.on("console", (m) => { if (m.type() === "error") console.log("CONSOLE ERROR:", m.text()); });
page.on("pageerror", (e) => console.log("PAGE ERROR:", e.message));

for (const [name, path, user] of routes) {
  if (user) {
    await page.evaluateOnNewDocument((u) => localStorage.setItem("fibroblend.user", JSON.stringify(u)), user);
  }
  await page.goto("http://localhost:4173" + path, { waitUntil: "networkidle0" });
  await new Promise((r) => setTimeout(r, 300));
  await page.screenshot({ path: `/tmp/shots/${name}.png`, fullPage: true });
  console.log(name, "->", page.url());
}
await browser.close();
