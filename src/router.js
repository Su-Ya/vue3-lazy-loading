import { createRouter, createWebHistory } from 'vue-router'
import Home from '@/views/Home.vue'

export default createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: Home,
    },
    {
      path: '/story',
      name: 'story',
      component: () => import('@/views/Story.vue'),
    },
    {
      path: '/photos',
      name: 'photos',
      component: () => import('@/views/Photos.vue'),
    },
    {
      path: '/crisis',
      name: 'crisis',
      component: () => import('@/views/Crisis.vue'),
    }
  ],
})
