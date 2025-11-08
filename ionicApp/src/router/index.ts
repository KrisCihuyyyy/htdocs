import { createRouter, createWebHistory } from '@ionic/vue-router';
import { RouteRecordRaw } from 'vue-router';

// Import halaman
import TabsPage from '../views/TabsPage.vue';   // Tab container
import HomePage from '../views/HomePage.vue';   // Halaman utama
import LoginPage from '../views/LoginPage.vue'; // 🔐 Halaman login baru

const routes: Array<RouteRecordRaw> = [
  {
    path: '/',
    redirect: '/login' // Arahkan ke login saat pertama kali buka app
  },
  {
    path: '/login',
    component: LoginPage
  },
  {
    path: '/tabs/',
    component: TabsPage,
    children: [
      {
        path: 'home',
        component: HomePage
      }
    ]
  }
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
});

// 🔒 Route Guard — wajib login dulu sebelum masuk /tabs/
router.beforeEach((to, from, next) => {
  const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';

  // Jika belum login dan mencoba masuk ke /tabs/
  if (!isLoggedIn && to.path.startsWith('/tabs')) {
    next('/login');
  } 
 
  else {
    next();
  }
});

export default router;


