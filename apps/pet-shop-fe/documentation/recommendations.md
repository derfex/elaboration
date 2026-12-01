# Pet-shop front-end. Recommendations

## Generate a component

Use `--dry-run` to partially predict result with no files changes.

```shell
nx g @nx/angular:component apps/pet-shop-fe/src/integrator/%nested-folder%/%component-name% --dry-run
```

Make the files changes.

```shell
nx g @nx/angular:component apps/pet-shop-fe/src/integrator/%nested-folder%/%component-name% 
```

## Generate a service

Use `--dry-run` to partially predict result with no files changes.

```shell
nx g @nx/angular:service ../integrator/%nested-folder%/%service-name% --project=pet-shop-fe --flat=false --dry-run
```

Make the files changes.

```shell
nx g @nx/angular:service ../integrator/%nested-folder%/%service-name% --project=pet-shop-fe --flat=false
```
