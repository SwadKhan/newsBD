import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // react-fast-marquee is CommonJS and needs the older default-import handling
  legacy: { inconsistentCjsInterop: true },
})
