import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/copy-pastinator/',  // replace with your actual repo name
  plugins: [react()],
})