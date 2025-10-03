import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  // FIX: Replaced process.cwd() with '.' to resolve a TypeScript type error.
  // In this context, '.' correctly resolves to the project root, which is the
  // intended directory for loading .env files with loadEnv.
  const env = loadEnv(mode, '.', '');
  return {
    plugins: [react()],
    // The API key will now be provided by the user, so we no longer need to define it here.
  }
})