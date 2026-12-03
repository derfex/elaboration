import type { Routes } from '@angular/router'

export const appRoutes: Routes = [
  {
    loadComponent: () => import('~pages/home-page/home-page.component').then((c) => c.HomePageComponent),
    path: '',
    title: 'Pet-shop | Elaboration. Angular',
  },
]
