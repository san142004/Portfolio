import { fileURLToPath, URL } from 'node:url'
import { rm } from 'node:fs/promises'
import { resolve } from 'node:path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    {
      name: 'exclude-uncleared-project-media',
      apply: 'build',
      async writeBundle({ dir }) {
        if (dir) {
          // Retain the historical design reference on disk, but never publish it.
          await rm(resolve(dir, 'marina-illustration.jpg'), { force: true })
        }
      },
    },
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  build: {
    target: 'es2022',
    sourcemap: false,
  },
})
