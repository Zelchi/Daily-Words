import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import runtimeEnv from 'vite-plugin-runtime-env';
import { fileURLToPath, URL } from 'node:url'

export default defineConfig({
    plugins: [react(), runtimeEnv()],
    resolve: {
        alias: {
            '@': fileURLToPath(new URL('./src', import.meta.url)),
        },
    },
})