import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import { GET as githubContributions } from './api/github-contributions'

// In development, answer /api/github-contributions with the same code Vercel runs in production.
const devApi: Plugin = {
  name: 'dev-api',
  configureServer(server) {
    server.middlewares.use('/api/github-contributions', async (_request, response) => {
      const result = await githubContributions()
      response.statusCode = result.status
      result.headers.forEach((value, key) => response.setHeader(key, value))
      response.end(await result.text())
    })
  }
}

export default defineConfig({ plugins: [react(), devApi] })
