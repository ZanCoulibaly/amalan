import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base './' : le build fonctionne dans n'importe quel sous-dossier (GitHub Pages compris).
export default defineConfig({
  plugins: [react()],
  base: './',
})
