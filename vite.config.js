import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// @vitejs/plugin-react was installed but never registered here, which
// silently disabled React Fast Refresh (HMR) during development.
export default defineConfig({
  plugins: [react(), tailwindcss()],
})
