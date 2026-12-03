/// <reference types='vitest/config' />
import viteAngularPlugin from '@analogjs/vite-plugin-angular'
import { defineConfig, type UserConfig } from 'vite'

// https://vitejs.dev/config
export default defineConfig(
  (): UserConfig => ({
    cacheDir: '../../../node_modules/.vite/apps/nx-welcome/nx-welcome-angular-fe',
    plugins: [viteAngularPlugin()],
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
        reportsDirectory: '../../../coverage/apps/nx-welcome/nx-welcome-angular-fe',
      },
      environment: 'jsdom',
      globals: false, // explicitly import `vitest`
      include: ['{src,tests}/**/*.{test,spec}.{js,mjs,cjs,ts,mts,cts,jsx,tsx}'],
      name: 'nx-welcome-angular-fe',
      reporters: ['default'],
      setupFiles: ['src/test-setup.ts'],
      watch: false,
    },
  }),
)
