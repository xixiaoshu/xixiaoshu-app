import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
  // Gitee Pages / GitHub Pages 部署时需要设置仓库名作为base路径
  // 格式：'/<你的仓库名>/'
  base: process.env.DEPLOY_PAGES === 'true' ? '/xixiaoshu-app/' : '/',
  server: {
    port: 3000,
    host: true,
    allowedHosts: ['x38a7d99.natappfree.cc', '.natappfree.cc'],
  },
})

