import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Ports 5175/4175 so this site can run beside Maew (5173/4173) and Servo (5174/4174).
export default defineConfig({
  base: '/',
  plugins: [react()],
  server: { port: 5175, strictPort: true },
})
