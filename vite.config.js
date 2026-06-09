import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    open: true,
    // host: true expone el servidor en la red local (WiFi), no solo en este
    // equipo. Así otra computadora del mismo WiFi puede abrir la app en vivo
    // usando http://<IP-de-esta-Mac>:5173
    host: true,
  },
})
