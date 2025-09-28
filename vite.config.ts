import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { crx } from 'vite-plugin-crx'

export default defineConfig({
  plugins: [
    react(),
    crx({
      manifest: './src/manifest.json'
    })
  ],
  build: {
    outDir: 'dist',
    rollupOptions: {
      input: {
        popup: 'src/popup/index.html',
        content: 'src/content/content.ts',
        background: 'src/background/background.ts'
      }
    }
  },
  resolve: {
    alias: {
      '@': '/src'
    }
  }
})
