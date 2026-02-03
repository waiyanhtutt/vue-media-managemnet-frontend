import { createRouter, createWebHistory, RouteRecordRaw } from 'vue-router'
import HomePage from '../views/HomePage.vue'
import NewsDetail from '../views/NewsDetail.vue'
import LoginPage from '../views/LoginPage.vue'
import store from '@/store'

const routes: Array<RouteRecordRaw> = [
  {
    path: '/',
    name: 'home',
    component: HomePage,
    meta: {requireAuth: true}
  },
  // {
  //   path: '/about',
  //   name: 'about',
  //   component: () => import('../views/AboutView.vue')
  // },
  {
    path: '/homepage',
    name: 'homepage',
    component: HomePage,
    meta: {requireAuth: true}
  },

  {
    path: '/loginpage',
    name: 'loginpage',
    component: LoginPage,
    meta : {guest: true}
  },

  // Method 1

  // {
  //   path: '/newsdetail/:newId',
  //   name: 'newsdetail',
  //   component : NewsDetail
  // }

  {
    path: '/newsdetail',
    name: 'newsdetail',
    component : NewsDetail
  }
]

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes
});

router.beforeEach((to, from, next) => {
  // console.log("this is To: ", to);
  // console.log("this is From: ", from);
  // console.log("this is Next: ",next);
  const token = store.getters.setToken;

  if (to.meta.requireAuth && !token) {
    next({ name: 'loginpage' });
  } else if(to.meta.guest && token) {
    next({ name: 'home' });
  } else {
    next();
  }
});

export default router
