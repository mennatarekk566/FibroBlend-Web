import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// In development the API runs on port 5099 (see api/Properties/launchSettings.json),
// so the dev server forwards /api calls there.
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      "/api": "http://localhost:5099",
    },
  },
  build: {
    outDir: "dist",
  },
});
