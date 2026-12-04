import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from "path"

export default defineConfig({
  // GitHub Pages project sites live under /<repo>/; set VITE_BASE when
  // building for Pages. Local dev and root-hosted deploys keep "/".
  base: process.env.VITE_BASE || '/',
  plugins: [
    react(),
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  server: {
    port: 5173,
    strictPort: false,
  },
})