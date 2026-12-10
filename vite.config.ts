import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Relative base so the build works at https://<user>.github.io/invitation/
// (or any sub-path / custom domain) without changes.
// Three pages: floral at /, the light church design at /celebrate/ and its dark twin at /dark/.
export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        main: 'index.html',
        celebrate: 'celebrate/index.html',
        dark: 'dark/index.html',
      },
    },
  },
})
