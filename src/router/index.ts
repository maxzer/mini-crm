import { createRouter, createWebHistory } from 'vue-router'
import ClientsView from '@/views/ClientsView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      redirect: '/clients' 
    },
    {
      path: '/clients',
      name: 'clients',
      component: ClientsView,
    },
    {
      path: '/clients/new',
      name: 'client-create',
      component: () => import('@/views/CreateClientView.vue'),
    },
    {
      path: '/clients/:id/edit',
      name: 'client-edit',
      component: () => import('@/views/EditClientView.vue'),
      props: (route) => ({ id: Number(route.params.id) }),
    },
  ],
})

export default router
