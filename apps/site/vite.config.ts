import path from 'node:path'
import { fileURLToPath } from 'node:url'

import babel from '@rolldown/plugin-babel'
import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

/** New URLs so a browser that cached the previous dev modules has to fetch these. */
function bustDevModules() {
  return {
    name: 'bust-dev-modules',
    apply: 'serve' as const,
    transform(code: string, id: string) {
      if (!id.includes(`${path.sep}src${path.sep}`) || id.includes('node_modules')) return
      return code.replace(/from\s+['"]([^'"]+)['"]/g, (match, spec: string) => {
        if (!spec.startsWith('.') && !spec.startsWith('@/')) return match
        if (spec.includes('v=50')) return match
        const join = spec.includes('?') ? '&' : '?'
        return match.replace(spec, `${spec}${join}v=50`)
      })
    },
  }
}

export default defineConfig({
  envDir: path.resolve(__dirname, '../..'),
  base: process.env.VITE_BASE_PATH ?? '/',
  server: {
    host: '127.0.0.1',
    port: 5180,
    strictPort: true,
    headers: {
      'Cache-Control': 'no-store',
    },
  },
  plugins: [react(), babel({ presets: [reactCompilerPreset()] }), bustDevModules()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      '@begur/ui': path.resolve(__dirname, '../../packages/ui/src/index.ts'),
    },
  },
})
