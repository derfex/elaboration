# Pragmatic calculations front-end. Code documentation. Path aliases

Purposes of using path aliases are described in
[documentation/architectural-agreements/path-aliases][root-documentation-path-aliases].

## Additional purpose

> [!TIP]  
> **TL;DR**
> - The `|@elaboration/` characters are used to shorten the import paths of internal libraries.
> - The `|` character is used as a prefix to shorten the import paths of the application's files.

Group imports in the following order:
- Import paths for third-party NPM packages.
- Import paths for internal libraries.
- Import paths for files specific to a particular project (`pragmatic-calculations-fe`).

For a universal solution, we use alphabetical sorting. It is enough to consider the first character.

## Example

```typescript
import { defineConfig, type UserConfig } from 'vite'
import { assertDefined } from '|@elaboration/dev'
import { example } from '|integrator/example'

// …
```


[root-documentation-path-aliases]: ../../../documentation/architectural-agreements/path-aliases.md
