import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/index'
import Home from '@/views/Home.vue'
import About from '@/views/About.vue'
import Skills from '@/views/Skills.vue'
import Projects from '@/views/Projects.vue'
import Contact from '@/views/Contact.vue'
import Experience from '@/views/Experience.vue'
import AdminLogin from '@/views/AdminLogin.vue'
import AdminDashboard from '@/views/AdminDashboard.vue'
import Studio from '@/views/Studio.vue'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home,
    meta: { transition: 'slide-up' }
  },
  {
    path: '/about',
    name: 'About',
    component: About,
    meta: { transition: 'fade' }
  },
  {
    path: '/skills',
    name: 'Skills',
    component: Skills,
    meta: { transition: 'fade' }
  },
  {
    path: '/experience',
    name: 'Experience',
    component: Experience,
    meta: { transition: 'fade' }
  },
  {
    path: '/projects',
    name: 'Projects',
    component: Projects,
    meta: { transition: 'fade' }
  },
  {
    path: '/contact',
    name: 'Contact',
    component: Contact,
    meta: { transition: 'fade' }
  },
  {
    path: '/studio',
    name: 'Studio',
    component: Studio,
    meta: { transition: 'fade', standalone: true }
  },
  {
    path: '/admin/login',
    name: 'AdminLogin',
    component: AdminLogin,
    meta: { transition: 'fade' }
  },
  {
    path: '/admin',
    name: 'AdminDashboard',
    component: AdminDashboard,
    meta: { transition: 'fade', requiresAuth: true }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    } else {
      return { top: 0, behavior: 'smooth' }
    }
  }
})

router.beforeEach((to) => {
  const auth = useAuthStore()
  if (to.meta.requiresAuth && !auth.isAuthenticated) {
    return { name: 'AdminLogin', query: { redirect: to.fullPath } }
  }
  if (to.name === 'AdminLogin' && auth.isAuthenticated) {
    return { name: 'AdminDashboard' }
  }
})

export default router
