import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Static build: plain files with relative asset URLs, for hosting inside
// another site (for example https://preston.drum.family/study-planner/app/).
// Hash routing keeps deep links and reloads working without server rewrites.
export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: './',
  define: { __HASH_ROUTER__: 'true' },
  build: { outDir: 'dist-static', emptyOutDir: true },
})
