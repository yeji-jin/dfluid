import { fileURLToPath } from 'node:url'
import { defineConfig, loadEnv, type ViteDevServer, type PreviewServer } from 'vite'
import react from '@vitejs/plugin-react'
import { GET as getBackground } from './api/background'

export default defineConfig(({ mode }) => {
  process.env.UNSPLASH_ACCESS_KEY ??=
    loadEnv(mode, process.cwd(), 'UNSPLASH_').UNSPLASH_ACCESS_KEY ?? ''

  function registerApi(server: ViteDevServer | PreviewServer) {
    server.middlewares.use('/api/background', async (req, res) => {
      if (req.method !== 'GET') return res.writeHead(405, { Allow: 'GET' }).end()

      const response = await getBackground()
      response.headers.forEach((value, name) => res.setHeader(name, value))
      res.statusCode = response.status
      res.end(await response.text())
    })
  }
  return {
    plugins: [
      react(),
      {
        name: 'local-background-api',
        configureServer: registerApi,
        configurePreviewServer: registerApi,
      },
    ],
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('.', import.meta.url)),
      },
    },
  }
})
