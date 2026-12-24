import { resolve } from 'node:path'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// npm run dev : page de démo (index.html + demo/)
// npm run build : la librairie seule, dans dist/
export default defineConfig({
  plugins: [react()],
  build: {
    lib: {
      entry: resolve(import.meta.dirname, 'src/index.js'),
      formats: ['es'],
      fileName: 'kc-react-modal',
      cssFileName: 'kc-react-modal',
    },
    rollupOptions: {
      // React n'est pas embarqué : c'est celui de l'application qui sert
      external: ['react', 'react-dom', 'react/jsx-runtime'],
    },
  },
})
