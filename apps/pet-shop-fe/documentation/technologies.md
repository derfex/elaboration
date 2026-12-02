# Pet-shop front-end. Technologies

## Angular

### `@angular/core`

- `ChangeDetectionStrategy.Eager`
- `ChangeDetectorRef`
- `Component`
- `DestroyRef`
- `Service`
- `inject`
- `provideBrowserGlobalErrorListeners`
- `type ApplicationConfig`
- `type OnInit`
- Signals
  - `computed`
  - `effect`
  - `input`
  - `output`
  - `signal`

- `@angular/core/rxjs-interop`
  - `takeUntilDestroyed`

- `@angular/core/testing`
  - `TestBed`
  - `getTestBed`
  - `type ComponentFixture`

### `@angular/cdk`

- `@angular/cdk/collections`
  - `SelectionModel`
  - `type SelectionChange`

### `@angular/common`

- `@angular/common/http`
  - `HttpClient`
  - `provideHttpClient`

### `@angular/forms`

- `FormsModule`

### `@angular/platform-browser`

- `bootstrapApplication`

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

## CSS

- CSS flexible box layout
- CSS grid layout
- `@media`
  - `@media (min-width: …)`
  - `@media screen`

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

## RxJS

- `BehaviorSubject`
- `map`
- `of`
- `type Observable`

## SASS

Basic syntax only.

## TypeScript

- `as const`
- `readonly`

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
- @angular/core
- @angular/forms
- @angular/material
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
- vite
- vite-plugin-static-copy
- vitest
