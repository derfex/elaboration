/// <reference types='vitest/config' />
import viteVuePlugin from '@vitejs/plugin-vue'
import { defineConfig, type UserConfig } from 'vite'

// https://vitejs.dev/config
export default defineConfig(
  (): UserConfig => ({
    cacheDir: '../../../node_modules/.vite/apps/nx-welcome/nx-welcome-vue-fe',
    server: {
      host: 'localhost',
      port: 4200,
    },
    preview: {
      host: 'localhost',
      port: 4300,
    },
    build: {
      commonjsOptions: {
        transformMixedEsModules: true,
      },
      emptyOutDir: true,
      outDir: '../../../dist/apps/nx-welcome/nx-welcome-vue-fe',
      reportCompressedSize: true,
    },
    plugins: [viteVuePlugin()],
    // Uncomment this if you are using workers.
    // worker: {
    //   plugins: () => [nxViteTsPaths()],
    // },
    // ↓
    // Uncomment this if you are using workers.
    // import tsconfigPaths from 'vite-tsconfig-paths'
    // …
    // worker: {
    //   plugins: [
    //     tsconfigPaths(),
    //   ],
    // },
    resolve: {
      tsconfigPaths: true,
    },
    root: import.meta.dirname,
    test: {
      coverage: {
        provider: 'v8' as const,
        reportsDirectory: '../../../coverage/apps/nx-welcome/nx-welcome-vue-fe',
      },
      environment: 'jsdom',
      globals: false, // explicitly import `vitest`
      include: ['{src,tests}/**/*.{test,spec}.{js,mjs,cjs,ts,mts,cts,jsx,tsx}'],
      name: 'nx-welcome-vue-fe',
      reporters: ['default'],
      watch: false,
    },
  }),
)
