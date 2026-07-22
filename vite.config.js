import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'path'
import { fileURLToPath } from 'url'
import { dirname } from 'path'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        missionControl: resolve(__dirname, 'mission-control.html'),
        login: resolve(__dirname, 'login.html'),
        signup: resolve(__dirname, 'signup.html'),
        documentWorkspace: resolve(__dirname, 'document-workspace.html'),
        knowledgeSearch: resolve(__dirname, 'knowledge-search.html'),
        telemetryMonitor: resolve(__dirname, 'telemetry-monitor.html'),
        settings: resolve(__dirname, 'settings.html'),
        futureTarget: resolve(__dirname, 'future-target.html'),
      },
    },
  },
})
