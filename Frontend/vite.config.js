/* global process */
import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig, loadEnv } from 'vite'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  return {
    plugins: [
      react(),
      babel({ presets: [reactCompilerPreset()] }),
      tailwindcss(),
    ],
    server: {
      proxy: {
        // Was hard-coded to :4000 while the backend and .env use :5000.
        '/api': env.VITE_API_PROXY_TARGET || 'http://localhost:5000',
      },
    },
    build: {
      rollupOptions: {
        output: {
          // Keep the heavy 3D engine and chart library out of the main bundle.
          manualChunks(id) {
            if (id.includes('node_modules/three')) return 'three'
            if (id.includes('node_modules/recharts') || id.includes('node_modules/d3-')) return 'charts'
          },
        },
      },
    },
  }
})
