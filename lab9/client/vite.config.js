import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    // requests to /api go to the express server, so CORS is not needed
    proxy: { "/api": "http://localhost:5000" },
  },
});
