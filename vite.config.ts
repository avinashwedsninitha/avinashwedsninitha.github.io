import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Relative base so the build works at https://<user>.github.io/invitation/
// (or any sub-path / custom domain) without changes.
// Pages: the dark church design at / (old /dark/ links redirect there),
// the light church design at /celebrate/ and the original floral one at /floral/.
export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        main: 'index.html',
        celebrate: 'celebrate/index.html',
        dark: 'dark/index.html',
        floral: 'floral/index.html',
      },
    },
  },
})
