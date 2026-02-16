import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/login': 'http://localhost:3000',
      '/signup': 'http://localhost:3000',
      '/rooms': 'http://localhost:3000',
      '/bookings': 'http://localhost:3000',
      '/health': 'http://localhost:3000',
      '/admin/bookings': 'http://localhost:3000'
    }
  }
})
