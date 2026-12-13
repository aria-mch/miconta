import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'

export default defineConfig(({ mode }) => ({
  base: mode === 'github' ? '/miconta/' : '/',
  plugins: [vue()],
}))