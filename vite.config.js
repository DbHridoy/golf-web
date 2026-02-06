import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { createRequire } from 'module';

const require = createRequire(import.meta.url);

export default defineConfig({
  server: {
    host: "0.0.0.0",
    port: "5173",
  },
  plugins: [react()],
});
