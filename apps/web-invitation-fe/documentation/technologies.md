# Web-invitation front-end. Technologies

## Angular

### `@angular/core`

- `Component`
- `DestroyRef`
- `Injectable`
- `Service`
- `inject`
- `provideBrowserGlobalErrorListeners`
- `type ApplicationConfig`
- `type OnInit`
- Signals
    - `computed`
    - `input`
    - `signal`

### `@angular/common`

- `NgOptimizedImage`

- `@angular/common/http`
    - `HttpClient`
    - `provideHttpClient`

- `@angular/common/http/testing`
    - `HttpTestingController`
    - `provideHttpClientTesting`

### `@angular/platform-browser`

- `DomSanitizer`
- `bootstrapApplication`
- `type SafeResourceUrl`

- `@angular/platform-browser/testing`
    - `BrowserTestingModule`
    - `platformBrowserTesting`

### `@angular/router`

- `RouterModule`
- `provideRouter`
- `type Route`

### Templates

- conditions:
    - `@if`
- cycles:
    - `@for (… of …; track …)`
- `@defer`

## CSS

- CSS flexible box layout
- CSS grid layout
- CSS Houdini
    - Custom Properties & Values
- `@media`
    - `@media (… <= width)`
    - `@media (… < width)`, `@media (width > …)`
    - `@media (hover: hover)`

## ECMAScript

- ECMAScript 2018
    - Spread operator.
- ECMAScript 2017
    - `async`, `await`.
    - Trailing commas.
- ECMAScript 2015 (6)
    - Arrow functions.
    - `const`, `let`.
    - ES6 classes.
    - ES6 collections:
        - `Map`
    - ES6 modules.
    - Promises.

## RxJS

- `map`
- `of`
- `shareReplay`
- `switchMap`
- `type Observable`

## SASS

- conditions:
    - `@if`
- `@include`
- `@mixin`
- `@use`

## TypeScript

- `as const`
- `asserts` (`asserts value is Type`)
- `extends` (`<Type extends …>`)
- `keyof` (`keyof Type`)
- `readonly`
- `satisfies`

- `ReadonlyMap<…, …>`

## Vite

- `defineConfig`
- `type UserConfig`

## Web API

- Console API

## Unknown

- `import.meta.dirname`

# Dependencies

## Dependencies

- @angular/common
- @angular/compiler
- @angular/core
- @angular/platform-browser
- @angular/router
- rxjs

## Dev dependencies

- @angular-devkit/core
- @angular-devkit/schematics
- @angular/build
- @angular/cli
- @angular/compiler-cli
- @angular/language-service
- @eslint/js
- @nx/angular
- @nx/devkit
- @nx/eslint
- @nx/eslint-plugin
- @nx/js
- @nx/playwright
- @nx/web
- @nx/workspace
- @playwright/test
- @schematics/angular
- @typescript-eslint/utils
- angular-eslint
- eslint
- eslint-plugin-playwright
- jsdom
- nx
- prettier
- sass
- tslib
- typescript
- typescript-eslint
- vitest
