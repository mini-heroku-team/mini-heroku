// AI-generated (Claude, 2026-12-27), review pending: Vineet
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  plugins: [react()],
  server: {
    // Forward API calls to Spring Boot so the browser sees one origin (no CORS setup).
    proxy: { '/api': 'http://localhost:8080' },
  },
  test: { environment: 'jsdom' },
})
