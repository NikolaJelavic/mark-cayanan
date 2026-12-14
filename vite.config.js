
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ mode }) => ({
  plugins: [react()],
  base: mode === 'github'
    ? 'https://nikolajelavic.github.io/mark-cayanan/'
    : '/',
}))

//  base:"/mark-cayanan/"