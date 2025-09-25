<template>
  <div class="flex h-screen bg-gray-50">
    <!-- Sidebar -->
    <Sidebar
      v-model:visible="sidebarVisible"
      :modal="isMobile"
      class="w-64 border-r border-gray-200 bg-white"
      :pt="{
        root: { class: 'w-64 h-full' },
        content: { class: 'h-full' }
      }"
    >
      <template #header>
        <div class="p-4 border-b border-gray-100">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-lg gradient-bg flex items-center justify-center">
              <i class="pi pi-chart-bar text-white text-xl"></i>
            </div>
            <div>
              <h2 class="font-bold text-gray-900">Dashboard MVP</h2>
              <p class="text-xs text-gray-500">Vue + PrimeVue</p>
            </div>
          </div>
        </div>
      </template>

      <div class="p-4">
        <nav class="space-y-2">
          <router-link
            v-for="item in menuItems"
            :key="item.route"
            :to="item.route"
            class="flex items-center gap-3 px-4 py-3 text-gray-700 rounded-lg hover:bg-blue-50 hover:text-blue-600 transition-colors"
            :class="{ 'bg-blue-50 text-blue-600 font-medium': $route.path === item.route }"
          >
            <i :class="item.icon" class="text-lg"></i>
            <span>{{ item.label }}</span>
          </router-link>
        </nav>

        <div class="mt-8 p-4 bg-gradient-to-br from-purple-50 to-blue-50 rounded-xl border border-purple-100">
          <div class="flex items-center gap-2 mb-2">
            <i class="pi pi-lightbulb text-purple-600"></i>
            <span class="text-sm font-medium text-purple-900">Tip del día</span>
          </div>
          <p class="text-xs text-purple-700">
            Usa Ctrl+K para búsqueda rápida en cualquier tabla
          </p>
        </div>
      </div>
    </Sidebar>

    <!-- Main Content Area -->
    <div class="flex-1 flex flex-col min-w-0">
      <!-- Header -->
      <header class="bg-white border-b border-gray-200 px-6 py-4">
        <div class="flex items-center justify-between">
          <div class="flex items-center gap-4">
            <!-- Mobile Menu Toggle -->
            <Button
              v-if="isMobile"
              icon="pi pi-bars"
              class="lg:hidden"
              text
              @click="sidebarVisible = !sidebarVisible"
            />
            
            <!-- Page Title -->
            <div>
              <h1 class="text-2xl font-bold text-gray-900">{{ pageTitle }}</h1>
              <p class="text-sm text-gray-600">{{ pageSubtitle }}</p>
            </div>
          </div>

          <div class="flex items-center gap-4">
            <!-- Search -->
            <div class="relative hidden md:block">
              <InputText
                v-model="searchQuery"
                placeholder="Buscar..."
                class="pl-10 w-80"
                @keyup.ctrl.k="focusSearch"
              />
              <i class="pi pi-search absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
            </div>

            <!-- Notifications -->
            <Button
              icon="pi pi-bell"
              class="p-button-text relative"
              @click="toggleNotifications"
            >
              <Badge
                v-if="notificationCount > 0"
                :value="notificationCount"
                class="absolute -top-1 -right-1"
              />
            </Button>

            <!-- User Menu -->
            <Menu ref="userMenu" :model="userMenuItems" popup>
              <template #item="{ item, props }">
                <a v-bind="props.action" class="flex items-center gap-2">
                  <i :class="item.icon"></i>
                  <span>{{ item.label }}</span>
                </a>
              </template>
            </Menu>
            
            <Button
              class="p-button-text"
              @click="toggleUserMenu"
            >
              <Avatar
                label="U"
                class="bg-blue-500"
                shape="circle"
                size="normal"
              />
            </Button>
          </div>
        </div>
      </header>

      <!-- Main Content -->
      <main class="flex-1 overflow-auto p-6">
        <div class="max-w-7xl mx-auto">
          <slot />
        </div>
      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useRoute } from 'vue-router'
import Sidebar from 'primevue/sidebar'
import Button from 'primevue/button'
import InputText from 'primevue/inputtext'
import Badge from 'primevue/badge'
import Menu from 'primevue/menu'
import Avatar from 'primevue/avatar'

const route = useRoute()

// Estado reactivo
const sidebarVisible = ref(false)
const searchQuery = ref('')
const notificationCount = ref(3)
const userMenu = ref()

// Responsive
const isMobile = ref(false)

const checkMobile = () => {
  isMobile.value = window.innerWidth < 1024
  if (!isMobile.value) {
    sidebarVisible.value = false
  }
}

onMounted(() => {
  checkMobile()
  window.addEventListener('resize', checkMobile)
})

onUnmounted(() => {
  window.removeEventListener('resize', checkMobile)
})

// Menu items
const menuItems = [
  {
    label: 'Dashboard',
    icon: 'pi pi-chart-bar',
    route: '/dashboard'
  },
  {
    label: 'Usuarios',
    icon: 'pi pi-users',
    route: '/users'
  },
  {
    label: 'Cursos',
    icon: 'pi pi-book',
    route: '/courses'
  },
  {
    label: 'Analytics',
    icon: 'pi pi-chart-line',
    route: '/analytics'
  }
]

const userMenuItems = [
  {
    label: 'Perfil',
    icon: 'pi pi-user',
    command: () => {
      console.log('Ver perfil')
    }
  },
  {
    label: 'Configuración',
    icon: 'pi pi-cog',
    command: () => {
      console.log('Configuración')
    }
  },
  {
    separator: true
  },
  {
    label: 'Cerrar sesión',
    icon: 'pi pi-sign-out',
    command: () => {
      console.log('Cerrar sesión')
    }
  }
]

// Page titles
const pageTitle = computed(() => {
  switch (route.path) {
    case '/dashboard':
      return 'Dashboard'
    case '/users':
      return 'Gestión de Usuarios'
    case '/courses':
      return 'Catálogo de Cursos'
    case '/analytics':
      return 'Analytics y Métricas'
    default:
      return 'Dashboard MVP'
  }
})

const pageSubtitle = computed(() => {
  switch (route.path) {
    case '/dashboard':
      return 'Resumen general y métricas principales'
    case '/users':
      return 'Administra usuarios y permisos'
    case '/courses':
      return 'Gestiona el contenido educativo'
    case '/analytics':
      return 'Visualiza métricas y tendencias'
    default:
      return 'Bienvenido al sistema'
  }
})

// Methods
const toggleUserMenu = (event: Event) => {
  userMenu.value.toggle(event)
}

const toggleNotifications = () => {
  console.log('Toggle notifications')
}

const focusSearch = () => {
  // Implementar lógica de búsqueda global
  console.log('Focus search')
}
</script>

<style scoped>
.router-link-exact-active {
  @apply bg-blue-50 text-blue-600 font-medium;
}
</style>