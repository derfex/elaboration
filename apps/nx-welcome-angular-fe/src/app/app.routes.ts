import type { Route } from '@angular/router'

export const appRoutes: Route[] = [
  {
    loadComponent: () =>
      import('~integrator/angular-example/nx-welcome/nx-welcome.component').then((c) => c.NxWelcomeComponent),
    path: 'nx-welcome',
  },
]
