import Accueil from '@/views/AccueilView.vue'
import Login from '@/views/LoginView.vue'
import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'Login',
      component: Login
    },
    {
      path: '/accueil/:login/:mdp',
      name: 'AccueilParams',
      component: () => import('../views/AccueilView.vue')
    }
  ],
})

export default router