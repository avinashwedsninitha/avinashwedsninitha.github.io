import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Relative base so the build works at https://avinashwedsninitha.github.io/
// (or any sub-path / custom domain) without changes.
// The invitation is at / (old /dark/ links redirect there).
export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        main: 'index.html',
        dark: 'dark/index.html',
      },
    },
  },
})
