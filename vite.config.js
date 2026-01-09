import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'path'

const prerenderRoutes = [
  '/',
  '/tourisme',
  '/viticulture',
  '/restaurants',
  '/boulangerie',
  '/immobilier',
  '/hebergements',
  '/websites',
  '/audit-site-web',
  '/solutions',
  '/demo',
  '/contact',
  '/responsive-demo',
]

// https://vite.dev/config/
export default defineConfig(({ command }) => {
  const isBuild = command === 'build'

  return {
    plugins: [
      react(),
      tailwindcss(),
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, './src'),
      },
    },
    server: {
      host: '0.0.0.0',
      allowedHosts: true,
      proxy: {
        '/chatbot-api': {
          target: 'https://chatbot-bestoftours.fly.dev',
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/chatbot-api/, ''),
          secure: true,
        },
      },
    },
  }
})
