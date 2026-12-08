import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    allowedHosts: [
      'nibble-manly-automaker.ngrok-free.dev'
    ],
    host: true
  }
})