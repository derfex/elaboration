# `derfex` profile data server. Technologies

## ECMAScript

- ECMAScript 2018
    - Spread operator.
- ECMAScript 2017
    - `async`, `await`.
    - Trailing commas.
- ECMAScript 2015 (6)
    - Arrow functions.
    - `const`, `let`.
    - Destructuring.
    - ES6 classes.
    - ES6 collections:
        - `Map`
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

## TypeScript

- `as const`
- `readonly`

- `ReadonlyMap<…, …>`

# Dependencies

## Dependencies

### Were added during the application initialization

- @nestjs/common
- @nestjs/core
- @nestjs/platform-express
- fs-extra
- reflect-metadata

## Dev dependencies

### Were added during the application initialization

- @nestjs/schematics
- @nestjs/testing
- @nx/jest
- @nx/nest
- @nx/node
- @nx/webpack
- @types/fs-extra
- @types/jest
- jest
- jest-environment-node
- jest-util
- ts-jest
- ts-node
- webpack-cli

### Implied

- @eslint/js
- @nx/eslint
- @nx/eslint-plugin
- @nx/js
[//]: # (TODO?: Do we use `@typescript-eslint/parser`?)
- @typescript-eslint/parser
- @typescript-eslint/utils
- eslint
- eslint-plugin-playwright
- nx
- prettier
- typescript
- typescript-eslint
