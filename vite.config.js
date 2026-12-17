import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    host: true, // bind to 0.0.0.0 so the live preview works
    port: 5173,
    strictPort: true,
    allowedHosts: true, // accept the sandbox preview host
  },
  preview: {
    host: true,
    port: 4173,
    allowedHosts: true,
  },
});
