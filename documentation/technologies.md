# Elaboration (web front-end and node). Technologies. Used

Goals:

- Track the technologies being used.
- Identify outdated technologies that should be replaced.

## Analog

### `@analogjs/vitest-angular/setup-testbed`

- `setupTestBed`

## Angular

### `@angular/core`

- `ChangeDetectorRef`
- `Component`
- `DOCUMENT`
- `DestroyRef`
- `Injectable`
- `InjectionToken`
- `PLATFORM_ID`
- `Renderer2`
- `Service`
- `inject`
- `provideBrowserGlobalErrorListeners`
- `type ApplicationConfig`
- `type ElementRef<…>`
- `type OnInit`
- Signals
    - `computed`
    - `effect`
    - `input`
    - `linkedSignal`
    - `output`
    - `signal`
    - `viewChild`
    - `type InputSignal`

- `@angular/core/rxjs-interop`
    - `takeUntilDestroyed`
    - `toSignal`

- `@angular/core/testing`
    - `TestBed`
    - `getTestBed`
    - `type ComponentFixture`

### `@angular/cdk`

- `@angular/cdk/collections`
    - `SelectionModel`
    - `type SelectionChange`

### `@angular/common`

- `NgComponentOutlet`
- `NgOptimizedImage`
- `NgTemplateOutlet`

- `@angular/common/http`
    - `HttpClient`
    - `provideHttpClient`

- `@angular/common/http/testing`
    - `HttpTestingController`
    - `provideHttpClientTesting`

### `@angular/forms`

- `FormsModule`

### `@angular/platform-browser`

- `DomSanitizer`
- `bootstrapApplication`
- `type SafeResourceUrl`

- `@angular/platform-browser/testing`
    - `BrowserTestingModule`
    - `platformBrowserTesting`

- `@angular/platform-browser-dynamic/testing`, deprecated
    - `BrowserDynamicTestingModule`
    - `platformBrowserDynamicTesting`

### `@angular/router`

- `RouterModule`
- `provideRouter`
- `type Route`

### Templates

- conditions:
    - `@if`
    - `@else`
- cycles:
    - `@for (… of …; track …)`
    - `@empty`
- `@defer`
- `<ng-container />`
- `<ng-content />`
- `<ng-template />`

## CSS

- CSS flexible box layout
- CSS grid layout
    - `grid-template-columns: subgrid`
- CSS Houdini
    - Custom Properties & Values
- `@keyframes`
- `@media`
    - `@media (min-width: …)`
    - `@media (… <= width)`
    - `@media (… < width)`, `@media (width > …)`
    - `@media (hover: hover)`
    - `@media (hover: none)`
    - `@media (prefers-reduced-motion: no-preference)`
    - `@media screen`
- `field-sizing: content`

## ECMAScript

- ECMAScript 2018
    - Spread operator.
- ECMAScript 2017
    - `async`, `await`.
    - Trailing commas.
- ECMAScript 2015 (6)
    - Arrow functions.
    - `const`, `let`.
    - Destructuring, object property shorthand.
    - ES6 classes.
    - ES6 collections:
        - `Map`
        - `Set`
    - ES6 modules.
    - Promises.

## Nest

### `@nestjs/common`

- `@Body`
- `@Controller`
- `@Get`
- `@Injectable`
- `@Module`
- `@Post`

- `HttpException`
- `HttpStatus`

- `Logger`

### `@nestjs/core`

- `NestFactory`

### `@nestjs/testing`

- `Test`
- `TestingModule`

## Node

- `'node:fs/promises'`
    - `access`
    - `constants`
- `'node:path'`

- `__dirname`

## Nx

### `@nx/devkit`

- `workspaceRoot`

### `@nx/playwright/preset`

- `nxE2EPreset`

## Pinia

- `createPinia`
- `defineStore`

## Playwright

### `@playwright/test`

- `expect`
- `test`
- `type PlaywrightTestArgs`
- `type PlaywrightTestOptions`
- `type PlaywrightWorkerArgs`
- `type PlaywrightWorkerOptions`

- `defineConfig`
- `devices`

## RxJS

- `BehaviorSubject`
- `Subject`
- `catchError`
- `combineLatest`
- `debounceTime`
- `delay`
- `distinctUntilChanged`
- `map`
- `noop`
- `of`
- `shareReplay`
- `switchMap`
- `tap`
- `zip`
- `type Observable`

## SASS

- conditions:
    - `@if`
    - `@else`
- cycles: `@for $_i from $_a through $_b`
- `@function`, `@return`
- `@include`
- `@mixin`
- `@use`

## TypeScript

- `as const`
- `asserts` (`asserts value is Type`)
- `extends` (`<Type extends …>`)
- `is` (`value is Type`)
- `keyof` (`keyof Type`)
- `readonly`
- `satisfies`
- `typeof`

- `NoInfer<…>`
- `ReadonlyMap<…, …>`
- `ReadonlySet<…>`
- `Required<…>`
- `ReturnType<…>`

- `declare module …`

## Vite

- `defineConfig`
- `type ConfigEnv`
- `type PluginOption`
- `type UserConfig`

- `import.meta.env.VITE_*`

## Vitest

- `afterEach`
- `beforeEach`
- `describe`
- `expect`
- `it`
- `vi`
- `type Mock`

- `vitest/config`
    - `defineConfig`

## Vue

- Composition API
- Composables

- `<script lang="ts" setup>`
- `<style lang="sass" scoped>`

- `defineEmits`
- `defineModel`
- `defineProps`

- Reactivity API: Core
    - `computed`
    - `ref`
    - `watch`
    - `watchEffect`
    - `type ComputedRef`
- Reactivity API: Advanced
    - `shallowRef`
    - `type ShallowRef`

- `createApp`
- `defineComponent`

### Template

- `<template v-if="…">…`
- `<template v-for="… of …" :key="…">…`

### `vue-router`

- `RouterLink`
- `RouterView`

- `createRouter`
- `createWebHistory`
- `type RouteComponent`

## Web API

- CSSOM view API
    - `MediaQueryList`
    - `MediaQueryListEvent`
- Console API
- Web Storage API

## Unknown

- Vite?
    - `import.meta.env.BASE_URL`

- `import.meta.dirname`
