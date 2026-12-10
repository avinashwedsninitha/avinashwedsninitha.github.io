import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Relative base so the build works at https://<user>.github.io/invitation/
// (or any sub-path / custom domain) without changes.
// Two pages: the floral version at / and the colourful one at /celebrate/.
export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        main: 'index.html',
        celebrate: 'celebrate/index.html',
      },
    },
  },
})
