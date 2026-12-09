# Elaboration (web front-end and node). Architectural agreements. Path aliases

Purposes of using path aliases:

- To shorten long path sequences to shorter ones.
- To avoid relative paths, which require more adjustments when moving files.
  Example: File A uses File B.
  With a relative import path,
  corrections will be required both when File A is moved and when File B is moved or renamed.
  With an import path using an alias, corrections will be required only when File B is moved or renamed.

## Additional purpose

To shorten internal paths for imports, `|` characters are used.
The `|` character code is greater than the codes of the English alphabet characters and the `@` character,
so when sorting in ascending order, internal imports will be placed after third-party imports.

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
  But we can not use them because of [vue-loader's transform rules][vue-loader's transform rules].
- `'{'` and `'}'` looks strange.
- Microsoft Windows does not allow file names to be named using the '|' character.
This means we have less to worry about ambiguity.
So we use `'|'` for now.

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

## Example

### TypeScript

```typescript
import { defineConfig, type UserConfig } from 'vite'
import { example } from '|integrator/example'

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
