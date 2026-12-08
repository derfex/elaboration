import esLintNXPlugin from '@nx/eslint-plugin'
import tsESLintPlugin from '@typescript-eslint/eslint-plugin'

export default [
  ...esLintNXPlugin.configs['flat/base'],
  ...esLintNXPlugin.configs['flat/typescript'],
  ...esLintNXPlugin.configs['flat/javascript'],
  {
    ignores: [
      '**/dist',
      '**/vite.config.*.timestamp*',
      '**/vitest.config.*.timestamp*',
    ],
  },
  {
    files: ['**/*.ts', '**/*.tsx', '**/*.js', '**/*.jsx', '**/*.vue'],
    rules: {
      '@nx/enforce-module-boundaries': [
        'error',
        {
          allow: ['^.*/eslint(\\.base)?\\.config\\.[cm]?[jt]s$'],
          depConstraints: [
            {
              bannedExternalImports: ['@angular/*', '@nestjs/*', 'vue'],
              onlyDependOnLibsWithTags: ['scope:shared'],
              sourceTag: 'scope:shared',
            },
            {
              onlyDependOnLibsWithTags: ['scope:shared'],
              sourceTag: 'scope:derfex-profile-data-server',
            },
            {
              onlyDependOnLibsWithTags: ['scope:shared'],
              sourceTag: 'scope:derfex-profile-fe',
            },
            {
              onlyDependOnLibsWithTags: ['scope:shared'],
              sourceTag: 'scope:nx-welcome-angular-fe',
            },
            {
              onlyDependOnLibsWithTags: ['scope:shared'],
              sourceTag: 'scope:nx-welcome-vue-fe',
            },
            {
              onlyDependOnLibsWithTags: ['scope:shared'],
              sourceTag: 'scope:pet-shop-fe',
            },
            {
              onlyDependOnLibsWithTags: ['scope:shared'],
              sourceTag: 'scope:pragmatic-calculations-fe',
            },
            {
              onlyDependOnLibsWithTags: ['scope:shared'],
              sourceTag: 'scope:vehicles-registry-fe',
            },
            {
              onlyDependOnLibsWithTags: ['scope:shared'],
              sourceTag: 'scope:web-invitation-fe',
            },
            {
              sourceTag: 'type:feature',
              onlyDependOnLibsWithTags: [
                'type:feature',
                'type:ui',
                'type:util',
              ],
            },
            {
              sourceTag: 'type:ui',
              onlyDependOnLibsWithTags: ['type:ui', 'type:util'],
            },
            {
              sourceTag: 'type:util',
              onlyDependOnLibsWithTags: ['type:util'],
            },
          ],
          enforceBuildableLibDependency: true,
        },
      ],
    },
  },
  {
    files: [
      '**/*.ts',
      '**/*.tsx',
      '**/*.cts',
      '**/*.mts',
      '**/*.js',
      '**/*.jsx',
      '**/*.cjs',
      '**/*.mjs',
    ],
    // Override or add rules here
    rules: {},
  },

  {
    files: ['**/*.{js,ts,vue}'],
    name: 'app/{js,ts,vue}/sort',
    rules: {
      'sort-keys': ['error', 'asc', { caseSensitive: true, minKeys: 2, natural: true }],
    },
  },

  {
    files: ['**/*.{ts,vue}'],
    name: 'app/{ts,vue}/typification',
    plugins: {
      '@typescript-eslint': tsESLintPlugin,
    },
    rules: {
      '@typescript-eslint/explicit-function-return-type': 'error',
      '@typescript-eslint/explicit-module-boundary-types': 'error',
      '@typescript-eslint/no-explicit-any': 'warn',
    },
  },
]
