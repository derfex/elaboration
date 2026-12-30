# Elaboration (web front-end and node). Architectural agreements

## Adapters for the internal libraries

When using an internal library, create an adapter to minimize [coupling][glossary:coupling].  
Location and naming: `.src/integrator/<short_library_name>/<library_name>.adapter.ts`.

- `<library_name>` — for example, `util-dev`.
- `<short_library_name>` — for example, `dev` for `util-dev`.

See also: [path-aliases][path-aliases].


[glossary:coupling]: glossary.md#Coupling

[path-aliases]: path-aliases.md
