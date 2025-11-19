import { createRouter, createWebHistory } from 'vue-router';
import LoginView from '@/views/LoginView.vue';
import OrdersListView from '@/views/OrdersListView.vue';
import OrderDetailsView from '@/views/OrderDetailsView.vue';
import NotFoundView from '@/views/NotFoundView.vue';
import { useAuthStore } from '@/stores/auth';

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      redirect: '/auth',
    },
    {
      path: '/auth',
      name: 'auth',
      component: LoginView,
    },
    {
      path: '/orders',
      name: 'ordersList',
      component: OrdersListView,
      meta: { requiresAuth: true }
    },
    {
      path: '/order/:id',
      name: 'orderView',
      component: OrderDetailsView,
      meta: { requiresAuth: true },
      beforeEnter: (to, from, next) => {
        const idParam = to.params.id;

        if (!idParam) {
          return next('/order/101');
        }

        const id = Number(idParam);

        if (isNaN(id) || id < 100) {
          return next({
            path: '/orders',
            query: { error: 'Invalid Order ID. Must be a number >= 100.' }
          });
        }

        next();
      }
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'notFound',
      component: NotFoundView,
    }
  ]
});

router.beforeEach((to, from, next) => {
  const authStore = useAuthStore();

  if (to.meta.requiresAuth && !authStore.isAuthenticated) {
    next('/auth');
  } else {
    next();
  }
});

export default router;