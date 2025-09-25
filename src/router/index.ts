import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'

// Lazy loading de componentes para optimizar bundle
const DashboardView = () => import('@/views/dashboard/DashboardView.vue')
const UsersView = () => import('@/views/users/UsersView.vue')
const CoursesView = () => import('@/views/courses/CoursesView.vue')
const AnalyticsView = () => import('@/views/analytics/AnalyticsView.vue')

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    redirect: '/dashboard'
  },
  {
    path: '/dashboard',
    name: 'Dashboard',
    component: DashboardView,
    meta: {
      title: 'Dashboard | Inicio',
      requiresAuth: false
    }
  },
  {
    path: '/users',
    name: 'Users',
    component: UsersView,
    meta: {
      title: 'Usuarios | Gestión',
      requiresAuth: false
    }
  },
  {
    path: '/courses',
    name: 'Courses',
    component: CoursesView,
    meta: {
      title: 'Cursos | Catálogo',
      requiresAuth: false
    }
  },
  {
    path: '/analytics',
    name: 'Analytics',
    component: AnalyticsView,
    meta: {
      title: 'Analytics | Métricas',
      requiresAuth: false
    }
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: () => import('@/views/NotFoundView.vue')
  }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    } else {
      return { top: 0 }
    }
  }
})

// Guard para actualizar el título de la página
router.beforeEach((to, from, next) => {
  const title = to.meta?.title as string
  if (title) {
    document.title = title
  }
  next()
})

export default router