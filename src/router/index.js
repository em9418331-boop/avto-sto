import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import Catalog from '../views/Catalog.vue'
import Product from '../views/Product.vue'
import Service from '../views/Service.vue'
import Wash from '../views/Wash.vue'
import About from '../views/About.vue'
import Account from '../views/Account.vue'
import Login from '../views/Login.vue'
import Register from '../views/Register.vue'

const routes = [
  { path: '/', component: Home },
  { path: '/catalog', component: Catalog },
  { path: '/product/:id', component: Product },
  { path: '/service', component: Service },
  { path: '/wash', component: Wash },
  { path: '/about', component: About },
  { path: '/account', component: Account },
  { path: '/login', component: Login },
  { path: '/register', component: Register }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach((to) => {
  const isAuth = localStorage.getItem('auth') === 'true'
  if (!isAuth && to.path !== '/login' && to.path !== '/register') {
    return '/login'
  }
})

export default router