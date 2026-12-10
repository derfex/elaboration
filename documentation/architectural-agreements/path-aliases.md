# Pragmatic calculations front-end. Code documentation. Path aliases

<!--
TODO: Move to `architectural-agreements`.
# Elaboration (web front-end and node). Architectural agreements. Path aliases
-->

Purposes of using path aliases:

- To shorten long path sequences to shorter ones.
- To avoid relative paths, which require more adjustments when moving files.
  Example: File A uses File B.
  With a relative import path,
  corrections will be required both when File A is moved and when File B is moved or renamed.
  With an import path using an alias, corrections will be required only when File B is moved or renamed.

## Additional purpose

### Resume

To shorten internal paths for imports, `|` characters are used.
The `|` character code is greater than the codes of the English alphabet characters and the `@` character,
so when sorting in ascending order, internal imports will be placed after third-party imports.

### Explanation

Group imports in the following order:
- Import paths for third-party NPM packages.
- Import paths for internal libraries.
- Import paths for files specific to a particular project.

For a universal solution, we use alphabetical sorting. It is enough to consider the first character.

Import paths for third-party NPM packages can begin with letters of the English alphabet, digits, and the `@` character.
The character codes can be calculated using JavaScript.
```javascript
'@'.charCodeAt()
```
Let’s take a look at the character code table.

| character |  code |
|----------:|------:|
|     `'9'` |  `57` |
|         … |     … |
|     `'@'` |  `64` |
|         … |     … |
|     `'z'` | `122` |

Therefore, to achieve our purpose, we need to start the aliases with characters whose code is greater than `122`.
The character codes and the subsequent characters can be calculated using JavaScript.
```javascript
const npmPackageNameCharacters = ['@', 'z', '9']
const greatestNPMPackageNameCharacterCode = Math.max(...npmPackageNameCharacters.map(char => char.charCodeAt()))
String.fromCharCode(greatestNPMPackageNameCharacterCode + 1)
```

There are a few character variants whose code is greater than the greatest NPM package name character code
and which can be entered from a keyboard.

| character |  code |
|----------:|------:|
|     `'z'` | `122` |
|         … |     … |
|    `'\|'` | `124` |
|         … |     … |
|     `'~'` | `126` |

The `|@elaboration/` characters are used to shorten the import paths of internal libraries.
Note the first character in the sequence.
The `|` character code is greater than the greatest NPM package name character code,
so when sorting in ascending order,
the import paths for internal libraries will be placed after the import paths for third-party NPM packages.

The `|` character is used as a prefix to shorten the import paths of the project's files.
The `|a` character codes are greater than `|@elaboration/` characters codes,
the `~` character code is greater than `|` character code,
so when sorting in ascending order,
the import paths of the project's files will be placed after the import paths for internal libraries.

### What other options are there?

There are a few character variants whose code is greater than the codes of the letters of the English alphabet and which can be entered from a keyboard.

| character |  code |
|----------:|------:|
|     `'z'` | `122` |
|     `'{'` | `123` |
|    `'\|'` | `124` |
|     `'}'` | `125` |
|     `'~'` | `126` |

- Aliases with `'~'` looks good.
  But we can not use them with Vue because of [vue-loader's transform rules][vue-loader's transform rules].
- `'{'` and `'}'` looks strange.
- Microsoft Windows does not allow file names to be named using the '|' character.
This means we have less to worry about ambiguity.
So we use `'|'` for now.
…and `~` sometimes.

Other ideas:
- `'¡'`, “Inverted Exclamation Mark”.
  It could be interpreted as an abbreviation for “internal” and/or “import”.
  The author of the idea has not seen any keyboards allow us to type `'¡'` with one key.
- `'§'`, “Section”.
  Not all keyboards allow us to type `'§'` with one key.

| character |  code |
|----------:|------:|
|     `'¡'` | `161` |
|         … |     … |
|     `'§'` | `167` |

## Uniqueness

To make the sequence more unique, `||` is used.

## Examples

### TypeScript

```typescript
import { defineConfig, type UserConfig } from 'vite'
import { assertDefined } from '|@elaboration/dev'
import { example1 } from '|integrator/example1'
import { example2 } from '~integrator/example2'

// …
```

### Vue

```vue
<script lang="ts" setup>
import { computed } from 'vue'
import AppUser from '||/integrator/ui/app-users/AppUser.vue'
  
// …
</script>

<template>
  <!-- TODO: Investigate. Such path alias does not work. -->
  <img alt="Vue logo" src="||/integrator/ui/vue-example/assets/logo.svg" />
</template>

<style lang="sass" scoped>
@use 'sass:math'
// TODO: Investigate. Such path alias does not work.
@use '||/integrator/ui-kit/ui-kit'

// …
</style>
```

## Configuration

The aliases need to be configured.

`tsconfig.json` — for correct TypeScript imports.

```json
{
  "compilerOptions": {
    "paths": {
      "||/*": ["./src/*"]
    }
  }
}
```

`vite.config.mts` — TODO: investigate.

```typescript
import { fileURLToPath, URL } from 'node:url'
import { defineConfig, type UserConfig } from 'vite'

export default defineConfig(
  (): UserConfig => ({
    // …
    resolve: {
      alias: {
        '||': fileURLToPath(new URL('./src', import.meta.url)),
      },
    },
    // …
  })
)
```


[vue-loader's transform rules]: https://vue-loader.vuejs.org/guide/asset-url.html#transform-rules
