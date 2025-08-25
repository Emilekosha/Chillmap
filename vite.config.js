import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/Chillmap/', // remplace Chillmap par le nom de ton repo
})
