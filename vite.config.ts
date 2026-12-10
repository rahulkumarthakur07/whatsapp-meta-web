import { defineConfig } from 'vite'

const apiTarget = process.env.VITE_DEV_API_PROXY || 'http://localhost:3001'

export default defineConfig({
  server: {
    port: 5173,
    allowedHosts: true,
    proxy: {
      '/api': { target: apiTarget, changeOrigin: true },
      '/webhooks': { target: apiTarget, changeOrigin: true },
      '/auth': { target: apiTarget, changeOrigin: true },
    },
  },
})
