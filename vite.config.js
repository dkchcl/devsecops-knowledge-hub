import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
export default defineConfig({
  plugins: [react()],
  base: './',
  build: { rollupOptions: { output: { manualChunks(id) {
    if (id.includes('/node_modules/')) {
      if (id.includes('/highlight.js/') || id.includes('/lowlight/')) return 'syntax'
      if (id.includes('/react-dom/') || id.includes('/react/') || id.includes('/scheduler/')) return 'react'
      if (!id.includes('/lucide-react/')) return 'markdown'
    }
  } } } }
})
