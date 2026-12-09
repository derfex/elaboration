# Pragmatic calculations front-end. Code documentation. Path aliases

Purposes of using path aliases are described in
[documentation/architectural-agreements/path-aliases][root-documentation-path-aliases].

Purposes of using path aliases:

- To shorten long path sequences to shorter ones.
- To avoid relative paths, which require more adjustments when moving files.
  Example: File A uses File B.
  With a relative import path,
  corrections will be required both when File A is moved and when File B is moved or renamed.
  With an import path using an alias, corrections will be required only when File B is moved or renamed.

## Additional purpose

> [!TIP]  
> **TL;DR**
> - The `|@elaboration/` characters are used to shorten the import paths of internal libraries.

Group imports in the following order:
- Import paths for third-party NPM packages.
- Import paths for internal libraries.
- Import paths for files specific to a particular project.

For a universal solution, we use alphabetical sorting. It is enough to consider the first character.

## Example

```typescript
import { defineConfig, type UserConfig } from 'vite'
import { assertDefined } from '|@elaboration/dev'

// …
```


[root-documentation-path-aliases]: ../../../documentation/architectural-agreements/path-aliases.md
