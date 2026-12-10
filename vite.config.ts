import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Relative base so the build works at https://<user>.github.io/invitation/
// (or any sub-path / custom domain) without changes.
export default defineConfig({
  base: './',
  plugins: [react()],
})
