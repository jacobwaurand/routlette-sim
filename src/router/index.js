import { createRouter, createWebHistory } from 'vue-router'

import HomeView from '@/views/HomeView.vue'
import BlackjackView from '@/views/BlackjackView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/blackjack/:gameCode',
      name: 'blackjack',
      component: BlackjackView,
      props: true,
    },
  ],
})

export default router
