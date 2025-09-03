import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0', // Permite conexiones desde cualquier dirección IP
    port: 5173,      // Puedes usar un puerto específico o dejar el predeterminado
  },
})
