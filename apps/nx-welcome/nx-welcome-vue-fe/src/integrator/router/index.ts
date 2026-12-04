import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '||/integrator/views/HomeView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      component: HomeView,
      name: 'home',
      path: '/',
    },
    {
      // route level code-splitting
      // this generates a separate chunk (About.[hash].js) for this route
      // which is lazy-loaded when the route is visited.
      component: (): Promise<VueComponent> => import('||/integrator/views/AboutView.vue'),
      name: 'about',
      path: '/about',
    },
  ],
})

export default router

type VueComponent = typeof import('*.vue')
