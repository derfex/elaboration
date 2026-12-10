# `derfex` profile front-end. Code documentation. Path aliases

Purposes of using path aliases, examples, configuration, etc. are described in
[documentation/architectural-agreements/path-aliases][root-documentation-path-aliases].

## Additional purpose

> [!TIP]  
> **TL;DR**
> - The `|@elaboration/` characters are used to shorten the import paths of internal libraries.
> - The `~` character is used as a prefix to shorten the import paths of the application's files.

Group imports in the following order:
- Import paths for third-party NPM packages.
- Import paths for internal libraries.
- Import paths for files specific to a particular project (`derfex-profile`).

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

The `~` character is used as a prefix to shorten the import paths of the project's files.
The `~` character code is greater than `|` character code,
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
- `'{'` and `'}'` looks strange.
- Microsoft Windows does not allow file names to be named using the '|' character.
This means we have less to worry about ambiguity.
So we use `'|'` and `'~'` for now.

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

## Examples

Examples are described in
[documentation/architectural-agreements/path-aliases][root-documentation-path-aliases:examples].


[root-documentation-path-aliases]: ../../../documentation/architectural-agreements/code-documentation.md
[root-documentation-path-aliases:examples]: ../../../documentation/architectural-agreements/code-documentation.md#Examples
