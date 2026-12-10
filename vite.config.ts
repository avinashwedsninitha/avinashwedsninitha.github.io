import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Relative base so the build works at https://<user>.github.io/invitation/
// (or any sub-path / custom domain) without changes.
// Two pages: the plain invitation at / and the floral version at /floral/.
export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        main: 'index.html',
        floral: 'floral/index.html',
      },
    },
  },
})
