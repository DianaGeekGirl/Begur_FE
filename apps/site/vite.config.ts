import path from 'node:path'
import { fileURLToPath } from 'node:url'

import babel from '@rolldown/plugin-babel'
import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

export default defineConfig({
  envDir: path.resolve(__dirname, '../..'),
  base: process.env.VITE_BASE_PATH ?? '/',
  server: {
    host: '127.0.0.1',
    port: 5180,
    strictPort: true,
  },
  plugins: [react(), babel({ presets: [reactCompilerPreset()] })],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      '@begur/ui': path.resolve(__dirname, '../../packages/ui/src/index.ts'),
    },
  },
})
