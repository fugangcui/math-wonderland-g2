import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  base: process.env.VITE_BASE_PATH || '/',
  plugins: [react(), tailwindcss()],
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            {
              name: 'react-vendor',
              test: /node_modules[\\/](react|react-dom|lucide-react)/
            },
            {
              name: 'math-generators',
              test: /src[\\/]data[\\/]generators[\\/]/
            }
          ]
        }
      }
    }
  },
  server: {
    port: 5178,
    host: true
  }
});
