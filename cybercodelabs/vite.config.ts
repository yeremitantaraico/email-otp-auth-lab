import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const API_PREFIX = '/api-mailer'
const BACKEND_URL = 'http://localhost:5004'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      [API_PREFIX]: {
        target: BACKEND_URL,
        changeOrigin: true,
      },
    },
  },
})
