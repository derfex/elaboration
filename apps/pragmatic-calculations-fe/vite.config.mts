/// <reference types='vitest/config' />
import viteVuePlugin from '@vitejs/plugin-vue'
import { type ConfigEnv, defineConfig, type PluginOption, type UserConfig } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'
import { viteStaticCopy } from 'vite-plugin-static-copy'

// https://vitejs.dev/config
export default defineConfig(
  ({ command }): UserConfig => ({
    cacheDir: '../../node_modules/.vite/apps/pragmatic-calculations-fe',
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
      outDir: '../../dist/apps/pragmatic-calculations-fe',
      reportCompressedSize: true,
    },
    plugins: [
      viteVuePlugin(),
      VitePWA({
        manifest: {
          background_color: '#000',
          description: 'Assistance in predicting benefits.',
          display: 'standalone',
          icons: [
            {
              sizes: 'any',
              src: 'assets/derfex-logotype.svg',
              type: 'image/svg+xml',
            },
            {
              sizes: '192x192',
              src: 'assets/derfex-logotype-192x192.webp',
              type: 'image/webp',
            },
            {
              sizes: '512x512',
              src: 'assets/derfex-logotype-512x512.png',
              type: 'image/png',
            },
          ],
          name: 'Pragmatic calculations | by derfex',
          short_name: 'Pragmatic calculations',
          theme_color: '#16d',
        },
        registerType: 'autoUpdate',
      }),
      commandToVitePluginsMap.get(command),
    ],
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
        reportsDirectory: '../../coverage/apps/pragmatic-calculations-fe',
      },
      environment: 'jsdom',
      globals: false, // explicitly import `vitest`
      include: ['{src,tests}/**/*.{test,spec}.{js,mjs,cjs,ts,mts,cts,jsx,tsx}'],
      name: 'pragmatic-calculations-fe',
      reporters: ['default'],
      watch: false,
    },
  }),
)

const commandToVitePluginsMap: ReadonlyMap<ConfigEnv['command'], PluginOption> = new Map<
  ConfigEnv['command'],
  PluginOption
>([
  [
    'build',
    viteStaticCopy({
      targets: [
        {
          dest: '.',
          rename: { stripBase: 1 },
          src: 'src/assets/*.*',
        },
      ],
    }),
  ],
  ['serve', null],
])
