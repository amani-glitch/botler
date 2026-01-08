import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'path'
// import prerender from '@prerenderer/rollup-plugin'
// import Renderer from '@prerenderer/renderer-puppeteer'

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
      // Prerender désactivé temporairement pour le build sans Chrome
      // ...(isBuild
      //   ? [
      //       prerender({
      //         staticDir: path.resolve(__dirname, 'dist'),
      //         routes: prerenderRoutes,
      //         renderer: new Renderer({
      //           headless: true,
      //           renderAfterDocumentEvent: 'prerender-ready',
      //           args: ['--no-sandbox', '--disable-setuid-sandbox'],
      //         }),
      //       }),
      //     ]
      //   : []),
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, './src'),
      },
    },
    server: {
      host: '0.0.0.0',
      allowedHosts: 'all',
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
