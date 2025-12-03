import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

// https://vitejs.dev/config/
export default defineConfig({
  define: {
    'process.env': {},
  },
  plugins: [
    react(),
  ],
  resolve: {
    alias: {
      '/mocks': path.join(__dirname, 'mocks'),
      '@assets': path.join(__dirname, 'src/assets'),
      '@component': path.join(__dirname, 'src/component'),
      '@store': path.join(__dirname, 'src/store'),
      '@utils': path.join(__dirname, 'src/utils'),
      '@type': path.join(__dirname, 'src/types'),
      'services': path.join(__dirname, 'src/services'),
      'modules': path.join(__dirname, 'src/modules'),
    }
  },
  server: {
    open: true,
  },
})