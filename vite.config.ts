import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  // Overridden to '/abdullahbahirofficial.github.io/' in CI (see
  // .github/workflows/deploy.yml) since this project deploys as a GitHub
  // Pages *project* site, not a username.github.io root site. Local dev,
  // build, preview, and tests all run at the root path.
  base: process.env.VITE_BASE_PATH ?? '/',
  plugins: [react(), tailwindcss()],
})
