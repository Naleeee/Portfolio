import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig(({ mode }) => ({
  plugins: [
    vue(),
    ...(mode === 'development' ? [vueDevTools()] : []),
    tailwindcss(),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  server: {
    port: parseInt(process.env.FRONTEND_PORT || '5173', 10),
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/gsap')) return 'gsap'
          if (/node_modules\/(vue|vue-router)\//.test(id)) return 'vue'
        },
      },
    },
  },
  ssgOptions: {
    mock: true,
    formatting: 'minify',
    script: 'async',
    beastiesOptions: false,
    includedRoutes: (paths: string[]) => [
      ...paths.filter((p) => !p.includes(':')),
      '/404',
    ],
  },
}))
