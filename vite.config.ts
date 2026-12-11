import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
  // EdgeOne Pages 部署，使用根路径
  base: '/',
  server: {
    port: 3000,
    host: true,
    allowedHosts: ['x38a7d99.natappfree.cc', '.natappfree.cc'],
  },
})

