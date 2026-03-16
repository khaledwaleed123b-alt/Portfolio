import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'  // ← ناقص ده

export default defineConfig({
  plugins: [
    react(),        // ← وده
    tailwindcss(),
  ],
  resolve: {
    alias: {
      '@': '/src',
    },
  },
})