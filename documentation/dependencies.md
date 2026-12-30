# Elaboration (web front-end and node). Dependencies

Goals:

- Track the dependencies being used.
- Identify unused dependencies and remove them.

## Dependencies

### `@angular/cdk`

Main possibilities:

- A11y
- Clipboard
- Drag and drop
- Layout
- Overlay
- Virtual scrolling

A peer dependency of `@angular/material`.

### `@angular/common`

Implements fundamental Angular framework functionality,
including directives and pipes, location services used in routing, HTTP services, localization support, and so on.

Used directly by the applications:

- [`derfex-profile`](../apps/derfex-profile)
- [`nx-welcome-angular-fe`](../apps/nx-welcome/nx-welcome-angular-fe)
- [`pet-shop-fe`](../apps/pet-shop-fe)
- [`web-invitation-fe`](../apps/web-invitation-fe)

### `@angular/compiler`

TODO.

Used directly by the applications:

- [`derfex-profile`](../apps/derfex-profile)
- [`nx-welcome-angular-fe`](../apps/nx-welcome/nx-welcome-angular-fe)
- [`web-invitation-fe`](../apps/web-invitation-fe)

### `@angular/core`

Implements Angular's core functionality, low-level services, and utilities.

Used directly by the applications:

- [`derfex-profile`](../apps/derfex-profile)
- [`nx-welcome-angular-fe`](../apps/nx-welcome/nx-welcome-angular-fe)
- [`pet-shop-fe`](../apps/pet-shop-fe)
- [`web-invitation-fe`](../apps/web-invitation-fe)

### `@angular/forms`

Forms.

Used directly by the applications:

- [`pet-shop-fe`](../apps/pet-shop-fe)

### `@angular/material`

UI component infrastructure and Material Design components for Angular web applications.

Used directly by the applications:

- [`pet-shop-fe`](../apps/pet-shop-fe)

### `@angular/platform-browser`

The web development framework for building modern apps.

Used directly by the applications:

- [`derfex-profile`](../apps/derfex-profile)
- [`nx-welcome-angular-fe`](../apps/nx-welcome/nx-welcome-angular-fe)
- [`pet-shop-fe`](../apps/pet-shop-fe)
- [`web-invitation-fe`](../apps/web-invitation-fe)

### `@angular/platform-browser-dynamic`

FIXME?: Deprecated?

Supports JIT compilation and execution of Angular apps on different supported browsers.

Used directly by the applications:

- [`pet-shop-fe`](../apps/pet-shop-fe)

### `@angular/router`

Router.

Used directly by the applications:

- [`derfex-profile`](../apps/derfex-profile)
- [`nx-welcome-angular-fe`](../apps/nx-welcome/nx-welcome-angular-fe)
- [`pet-shop-fe`](../apps/pet-shop-fe)
- [`web-invitation-fe`](../apps/web-invitation-fe)

### `@mdi/font`

Webfont distribution for the Material Design Icons.

Used directly by the applications:

- [`pragmatic-calculations-fe`](../apps/pragmatic-calculations-fe)
- [`vehicles-registry-fe`](../apps/vehicles-registry-fe)

### `@nestjs/common`

At a minimum, you need these dependencies: `@nestjs/core`, `@nestjs/common`, `rxjs`, and `reflect-metadata`.

Used directly by [`derfex-profile-data-server`](../apps/derfex-profile-data-server) application.

### `@nestjs/core`

At a minimum, you need these dependencies: `@nestjs/core`, `@nestjs/common`, `rxjs`, and `reflect-metadata`.

Used directly by [`derfex-profile-data-server`](../apps/derfex-profile-data-server) application.

### `@nestjs/platform-express`

TODO.
FIXME?: Do we need it?

### `fs-extra`

Used directly by [`derfex-profile-data-server`](../apps/derfex-profile-data-server) application.

### `pinia`

Used directly by [`vehicles-registry-fe`](../apps/vehicles-registry-fe) application.

### `reflect-metadata`

A dependency of:

- `@angular/compiler-cli`

A peer dependency of:

- `@nestjs/common`
- `@nestjs/core`
- `@nx/nest` (optional)

### `rxjs`

Used directly by the applications:

- [`derfex-profile`](../apps/derfex-profile)
- [`pet-shop-fe`](../apps/pet-shop-fe)
- [`web-invitation-fe`](../apps/web-invitation-fe)

A dependency of:

- `@angular-devkit/core`
- `@angular-devkit/schematics`

A peer dependency of:

- `@angular/cdk`
- `@angular/common`
- `@angular/core`
- `@angular/forms`
- `@angular/material`
- `@angular/router`
- `@nestjs/common`
- `@nestjs/core`
- `@nx/angular`

### `vue`

Used directly by the applications:

- [`nx-welcome-vue-fe`](../apps/nx-welcome/nx-welcome-vue-fe)
- [`pragmatic-calculations-fe`](../apps/pragmatic-calculations-fe)
- [`vehicles-registry-fe`](../apps/vehicles-registry-fe)

A peer dependency of:

- `@vitejs/plugin-vue`
- `@vue/test-utils`
- `pinia`
- `vue-router`
- `vuetify`

### `vue-router`

Used directly by the applications:

- [`nx-welcome-vue-fe`](../apps/nx-welcome/nx-welcome-vue-fe)
- [`pragmatic-calculations-fe`](../apps/pragmatic-calculations-fe)
- [`vehicles-registry-fe`](../apps/vehicles-registry-fe)

A peer dependency of:

- `@nx/vue`

### `vuetify`

Vuetify is a no-design-skills-required Open Source UI component framework for Vue.

Used directly by the applications:

- [`vehicles-registry-fe`](../apps/vehicles-registry-fe)

## Dev dependencies

TODO.

### `@analogjs/vite-plugin-angular`

Used directly by the applications:

- [`derfex-profile`](../apps/derfex-profile)
- [`nx-welcome-angular-fe`](../apps/nx-welcome/nx-welcome-angular-fe)
- [`pet-shop-fe`](../apps/pet-shop-fe)
- [`web-invitation-fe`](../apps/web-invitation-fe)

### `@analogjs/vitest-angular`

Used directly by the applications:

- [`nx-welcome-angular-fe`](../apps/nx-welcome/nx-welcome-angular-fe)

### `@angular-devkit/core`

### `@angular-devkit/schematics`

### `@angular/build`

Used directly by the applications (`project.json` only):

- [`derfex-profile`](../apps/derfex-profile)
- [`nx-welcome-angular-fe`](../apps/nx-welcome/nx-welcome-angular-fe)
- [`pet-shop-fe`](../apps/pet-shop-fe)
- [`web-invitation-fe`](../apps/web-invitation-fe)

### `@angular/cli`

### `@angular/compiler-cli`

### `@angular/language-service`

### `@eslint/js`

### `@nestjs/schematics`

### `@nestjs/testing`

Used directly by the applications:

- [`derfex-profile-data-server`](../apps/derfex-profile-data-server)

### `@nx/angular`

### `@nx/devkit`

### `@nx/eslint`

Used directly by the applications (`project.json` only):

- [`derfex-profile`](../apps/derfex-profile)
- [`nx-welcome-angular-fe`](../apps/nx-welcome/nx-welcome-angular-fe)
- [`pet-shop-fe`](../apps/pet-shop-fe)
- [`web-invitation-fe`](../apps/web-invitation-fe)

### `@nx/eslint-plugin`

Used directly by the applications:

- [`derfex-profile`](../apps/derfex-profile)
- [`nx-welcome-angular-fe`](../apps/nx-welcome/nx-welcome-angular-fe)
- [`pet-shop-fe`](../apps/pet-shop-fe)
- [`web-invitation-fe`](../apps/web-invitation-fe)

### `@nx/jest`

### `@nx/js`

### `@nx/nest`

### `@nx/node`

### `@nx/playwright`

Used directly by the applications:

- [`nx-welcome-angular-fe-e2e`](../apps/nx-welcome/nx-welcome-angular-fe-e2e)

### `@nx/vite`

### `@nx/vitest`

### `@nx/vue`

### `@nx/web`

### `@nx/webpack`

### `@nx/workspace`

### `@oxc-project/runtime`

It has been added for `derfex-profile` app's unit tests running.
Probably it is used indirectly by every Angular app's unit tests.

### `@playwright/test`

Used directly by the applications:

- [`nx-welcome-angular-fe-e2e`](../apps/nx-welcome/nx-welcome-angular-fe-e2e)

### `@schematics/angular`

### `@swc-node/register`

A peer dependency of:

- `nx` (optional)

### `@swc/core`

A peer dependency of:

- `@swc-node/register`
- `nx` (optional)
- `ts-node` (optional)

### `@swc/helpers`

A peer dependency of:

- `@swc/core` (optional)

### `@types/fs-extra`

### `@types/jest`

### `@types/node`

### `@typescript-eslint/eslint-plugin`

Used directly by [`eslint.config.mjs`](../eslint.config.mjs).

### `@typescript-eslint/parser`

Used directly by the applications:

- [`nx-welcome-vue-fe`](../apps/nx-welcome/nx-welcome-vue-fe)
- [`pragmatic-calculations-fe`](../apps/pragmatic-calculations-fe)
- [`vehicles-registry-fe`](../apps/vehicles-registry-fe)

### `@typescript-eslint/utils`

### `@vitejs/plugin-vue`

Used directly by the applications:

- [`nx-welcome-vue-fe`](../apps/nx-welcome/nx-welcome-vue-fe)
- [`pragmatic-calculations-fe`](../apps/pragmatic-calculations-fe)
- [`vehicles-registry-fe`](../apps/vehicles-registry-fe)

### `@vitest/coverage-v8`

### `@vitest/ui`

### `@vue/eslint-config-prettier`

[//]: # (TODO: Is it unused?)

### `@vue/eslint-config-typescript`

[//]: # (TODO: Is it unused?)

### `@vue/test-utils`

Used directly by the applications:

- [`nx-welcome-vue-fe`](../apps/nx-welcome/nx-welcome-vue-fe)
- [`pragmatic-calculations-fe`](../apps/pragmatic-calculations-fe)
- [`vehicles-registry-fe`](../apps/vehicles-registry-fe)

### `angular-eslint`

### `eslint`

### `eslint-config-prettier`

A dependency of:

- `@vue/eslint-config-prettier`

A peer dependency of:

- `@nx/eslint-plugin` (optional)

### `eslint-plugin-playwright`

Used directly by the applications:

- [`derfex-profile-e2e`](../apps/derfex-profile-e2e)
- [`nx-welcome-angular-fe-e2e`](../apps/nx-welcome/nx-welcome-angular-fe-e2e)
- [`nx-welcome-vue-fe-e2e`](../apps/nx-welcome/nx-welcome-vue-fe-e2e)
- [`pet-shop-fe-e2e`](../apps/pet-shop-fe-e2e)
- [`pragmatic-calculations-fe-e2e`](../apps/pragmatic-calculations-fe-e2e)
- [`vehicles-registry-fe-e2e`](../apps/vehicles-registry-fe-e2e)
- [`web-invitation-fe-e2e`](../apps/web-invitation-fe-e2e)

### `eslint-plugin-vue`

Used directly by the applications:

- [`nx-welcome-vue-fe`](../apps/nx-welcome/nx-welcome-vue-fe)
- [`pragmatic-calculations-fe`](../apps/pragmatic-calculations-fe)
- [`vehicles-registry-fe`](../apps/vehicles-registry-fe)

### `jest`

### `jest-environment-node`

### `jest-util`

### `jiti`

### `jsdom`

A peer dependency of:

- `vitest` (optional)

### `nx`

### `prettier`

### `sass`

### `ts-jest`

Used directly by the applications:

- [`derfex-profile-data-server`](../apps/derfex-profile-data-server) (`jest.config.cts`)

A peer dependency of:

- `@nx/jest` (optional)

### `ts-node`

A peer dependency of:

- `jest-config` (indirect dependence) (optional)

### `tslib`

### `typescript`

### `typescript-eslint`

### `vite`

Used directly by the applications:

- [`derfex-profile`](../apps/derfex-profile)
- [`nx-welcome-angular-fe`](../apps/nx-welcome/nx-welcome-angular-fe)
- [`nx-welcome-vue-fe`](../apps/nx-welcome/nx-welcome-vue-fe)
- [`pet-shop-fe`](../apps/pet-shop-fe)
- [`pragmatic-calculations-fe`](../apps/pragmatic-calculations-fe)
- [`vehicles-registry-fe`](../apps/vehicles-registry-fe)
- [`web-invitation-fe`](../apps/web-invitation-fe)

### `vite-plugin-pwa`

Used directly by the applications:

- [`pragmatic-calculations-fe`](../apps/pragmatic-calculations-fe)

### `vite-plugin-static-copy`

Used directly by the applications:

- [`derfex-profile`](../apps/derfex-profile)
- [`pet-shop-fe`](../apps/pet-shop-fe)
- [`pragmatic-calculations-fe`](../apps/pragmatic-calculations-fe)
- [`vehicles-registry-fe`](../apps/vehicles-registry-fe)
- [`web-invitation-fe`](../apps/web-invitation-fe)

### `vitest`

Used directly by the applications:

- [`nx-welcome-angular-fe`](../apps/nx-welcome/nx-welcome-angular-fe)
- [`nx-welcome-vue-fe`](../apps/nx-welcome/nx-welcome-vue-fe)
- [`pragmatic-calculations-fe`](../apps/pragmatic-calculations-fe)
- [`vehicles-registry-fe`](../apps/vehicles-registry-fe)

### `vue-tsc`

### `webpack-cli`

A peer dependency of:

- `@nx/webpack` (optional)
