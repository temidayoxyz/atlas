import { defineConfig } from 'vite'
import { resolve } from 'path'

export default defineConfig({
  base: '/atlas/',
  build: {
    rollupOptions: {
      input: {
        index: resolve(__dirname, 'index.html'),
        maps: resolve(__dirname, 'maps.html'),
        press: resolve(__dirname, 'press.html'),
        contact: resolve(__dirname, 'contact.html'),
      },
    },
  },
})
