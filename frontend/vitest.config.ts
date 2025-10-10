import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  plugins: [react()],
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts'],
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      '@/components/ui/button': path.resolve(__dirname, './src/__mocks__/@/components/ui/button.tsx'),
      '@/components/ui/input': path.resolve(__dirname, './src/__mocks__/@/components/ui/input.tsx'),
      '@/components/ui/card': path.resolve(__dirname, './src/__mocks__/@/components/ui/card.tsx'),
    },
  },
})