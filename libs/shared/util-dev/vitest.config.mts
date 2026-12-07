import type { UserConfig } from 'vite'
import { defineConfig } from 'vitest/config'

export default defineConfig(
  (): UserConfig => ({
    cacheDir: '../../../node_modules/.vite/libs/shared/util-dev',
    root: import.meta.dirname,
    test: {
      coverage: {
        provider: 'v8' as const,
        reportsDirectory: '../../../coverage/libs/shared/util-dev',
      },
      environment: 'node',
      globals: false, // explicitly import `vitest`
      include: ['{src,tests}/**/*.{test,spec}.{js,mjs,cjs,ts,mts,cts,jsx,tsx}'],
      name: 'util-dev',
      reporters: ['default'],
      watch: false,
    },
  }),
)
