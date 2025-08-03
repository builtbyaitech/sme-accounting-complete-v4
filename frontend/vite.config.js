import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    host: "0.0.0.0", // Host should be '0.0.0.0' for external access
    port: "4912426f-19f0-4b32-bb1a-827281093868-00-diudgyaceuwq.sisko.replit.dev:3000",      // Port for your development server
    allowedHosts: ["all"], // Allow all hosts, which is crucial for Replit
    proxy: {
      "/api": {
        target: "http://localhost:5000",
        changeOrigin: true,
      },
    },
  },
});