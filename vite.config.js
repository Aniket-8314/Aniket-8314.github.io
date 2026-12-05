import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // Relative base ensures assets load correctly on both
  // https://aniket-8314.github.io/ and https://aniket-8314.github.io/Portfolio/
  base: './',
})
