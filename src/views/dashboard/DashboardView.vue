<template>
  <div class="space-y-6">
    <!-- Stats Cards -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <StatCard
        v-for="(stat, index) in statsCards"
        :key="index"
        v-bind="stat"
      />
    </div>

    <!-- Charts Row -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <!-- User Growth Chart -->
      <Card class="col-span-1">
        <template #title>
          <div class="flex items-center justify-between">
            <span>Crecimiento de Usuarios</span>
            <Button
              icon="pi pi-refresh"
              class="p-button-text p-button-sm"
              @click="refreshUserGrowthData"
              :loading="isLoadingUserGrowth"
            />
          </div>
        </template>
        <template #content>
          <div v-if="hasUserGrowthData" class="h-64">
            <Chart
              type="line"
              :data="userGrowthChartData"
              :options="lineChartOptions"
              class="h-full"
            />
          </div>
          <div v-else class="flex items-center justify-center h-64 text-gray-500">
            <div class="text-center">
              <i class="pi pi-chart-line text-4xl mb-3"></i>
              <p>No hay datos disponibles</p>
            </div>
          </div>
        </template>
      </Card>

      <!-- Revenue Chart -->
      <Card class="col-span-1">
        <template #title>
          <div class="flex items-center justify-between">
            <span>Ingresos Mensuales</span>
            <Dropdown
              v-model="revenueTimeframe"
              :options="timeframeOptions"
              optionLabel="label"
              optionValue="value"
              class="w-36"
              @change="updateRevenueData"
            />
          </div>
        </template>
        <template #content>
          <div v-if="hasRevenueData" class="h-64">
            <Chart
              type="bar"
              :data="revenueChartData"
              :options="barChartOptions"
              class="h-full"
            />
          </div>
          <div v-else class="flex items-center justify-center h-64 text-gray-500">
            <div class="text-center">
              <i class="pi pi-chart-bar text-4xl mb-3"></i>
              <p>No hay datos de ingresos</p>
            </div>
          </div>
        </template>
      </Card>
    </div>

    <!-- Bottom Row -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <!-- Course Popularity Pie Chart -->
      <Card class="lg:col-span-1">
        <template #title>Popularidad por Categoría</template>
        <template #content>
          <div v-if="hasCourseData" class="h-64">
            <Chart
              type="doughnut"
              :data="coursePopularityData"
              :options="doughnutChartOptions"
              class="h-full"
            />
          </div>
          <div v-else class="flex items-center justify-center h-64 text-gray-500">
            <div class="text-center">
              <i class="pi pi-chart-pie text-4xl mb-3"></i>
              <p>No hay datos de cursos</p>
            </div>
          </div>
        </template>
      </Card>

      <!-- Recent Activity -->
      <Card class="lg:col-span-2">
        <template #title>
          <div class="flex items-center justify-between">
            <span>Actividad Reciente</span>
            <Button
              label="Ver todo"
              class="p-button-text p-button-sm"
              @click="viewAllActivity"
            />
          </div>
        </template>
        <template #content>
          <div class="space-y-4">
            <div
              v-for="(activity, index) in recentActivities"
              :key="index"
              class="flex items-start gap-4 p-3 hover:bg-gray-50 rounded-lg transition-colors"
            >
              <div class="flex-shrink-0">
                <div 
                  class="w-10 h-10 rounded-full flex items-center justify-center"
                  :class="getActivityIconClass(activity.type)"
                >
                  <i :class="activity.icon" class="text-sm"></i>
                </div>
              </div>
              <div class="flex-1 min-w-0">
                <p class="font-medium text-gray-900">{{ activity.title }}</p>
                <p class="text-sm text-gray-600">{{ activity.description }}</p>
                <p class="text-xs text-gray-400 mt-1">{{ activity.time }}</p>
              </div>
              <div class="flex-shrink-0">
                <Badge
                  :value="activity.badge"
                  :class="getBadgeClass(activity.type)"
                  v-if="activity.badge"
                />
              </div>
            </div>
          </div>
          
          <div v-if="recentActivities.length === 0" class="text-center py-8 text-gray-500">
            <i class="pi pi-inbox text-4xl mb-3"></i>
            <p>No hay actividad reciente</p>
          </div>
        </template>
      </Card>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { storeToRefs } from 'pinia'
import Card from 'primevue/card'
import Chart from 'primevue/chart'
import Button from 'primevue/button'
import Dropdown from 'primevue/dropdown'
import Badge from 'primevue/badge'
import StatCard from '@/components/ui/StatCard.vue'
import { useDashboardStore } from '@/stores/dashboard'
import { useNotifications } from '@/composables/useNotifications'

const dashboardStore = useDashboardStore()
const { stats, userGrowthData, revenueData, coursePopularityData } = storeToRefs(dashboardStore)
const notifications = useNotifications()

// Estado local
const isLoadingUserGrowth = ref(false)
const revenueTimeframe = ref('6months')

// Opciones para dropdowns
const timeframeOptions = [
  { label: '3 meses', value: '3months' },
  { label: '6 meses', value: '6months' },
  { label: '1 año', value: '12months' }
]

// Computed para stats cards
const statsCards = computed(() => [
  {
    title: 'Usuarios Totales',
    value: stats.value.totalUsers.toLocaleString(),
    icon: 'pi pi-users',
    color: 'blue' as const,
    growth: stats.value.growthRate.users,
    growthLabel: 'vs mes anterior'
  },
  {
    title: 'Cursos Activos',
    value: stats.value.totalCourses.toLocaleString(),
    icon: 'pi pi-book',
    color: 'green' as const,
    growth: stats.value.growthRate.courses,
    growthLabel: 'vs mes anterior'
  },
  {
    title: 'Artículos',
    value: stats.value.totalPosts.toLocaleString(),
    icon: 'pi pi-file-edit',
    color: 'purple' as const,
    growth: stats.value.growthRate.posts,
    growthLabel: 'vs mes anterior'
  },
  {
    title: 'Ingresos',
    value: `$${stats.value.totalRevenue.toLocaleString()}`,
    icon: 'pi pi-dollar',
    color: 'yellow' as const,
    growth: stats.value.growthRate.revenue,
    growthLabel: 'vs mes anterior'
  }
])

// Computed para datos de charts
const hasUserGrowthData = computed(() => 
  userGrowthData.value.labels.length > 0 && userGrowthData.value.datasets.length > 0
)

const hasRevenueData = computed(() => 
  revenueData.value.labels.length > 0 && revenueData.value.datasets.length > 0
)

const hasCourseData = computed(() => 
  coursePopularityData.value.labels.length > 0 && coursePopularityData.value.datasets.length > 0
)

const userGrowthChartData = computed(() => userGrowthData.value)
const revenueChartData = computed(() => revenueData.value)

// Opciones de charts
const lineChartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      display: false
    }
  },
  scales: {
    y: {
      beginAtZero: true,
      grid: {
        color: '#f1f5f9'
      }
    },
    x: {
      grid: {
        display: false
      }
    }
  }
}

const barChartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      display: false
    }
  },
  scales: {
    y: {
      beginAtZero: true,
      grid: {
        color: '#f1f5f9'
      },
      ticks: {
        callback: function(value: any) {
          return '$' + value.toLocaleString()
        }
      }
    },
    x: {
      grid: {
        display: false
      }
    }
  }
}

const doughnutChartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      position: 'bottom' as const,
      labels: {
        usePointStyle: true,
        padding: 20,
        font: {
          size: 12
        }
      }
    }
  }
}

// Actividad reciente mock
const recentActivities = ref([
  {
    type: 'user',
    icon: 'pi pi-user-plus',
    title: 'Nuevo usuario registrado',
    description: 'Juan Pérez se unió a la plataforma',
    time: 'Hace 2 minutos',
    badge: 'Nuevo'
  },
  {
    type: 'course',
    icon: 'pi pi-book',
    title: 'Curso publicado',
    description: 'Vue.js Avanzado disponible para estudiantes',
    time: 'Hace 1 hora',
    badge: 'Publicado'
  },
  {
    type: 'revenue',
    icon: 'pi pi-dollar',
    title: 'Pago procesado',
    description: 'Suscripción premium renovada - $99',
    time: 'Hace 3 horas',
    badge: '$99'
  },
  {
    type: 'content',
    icon: 'pi pi-file-edit',
    title: 'Artículo actualizado',
    description: 'Guía de TypeScript revisada y mejorada',
    time: 'Hace 5 horas',
    badge: 'Actualizado'
  }
])

// Métodos
const refreshUserGrowthData = async () => {
  isLoadingUserGrowth.value = true
  // Simular API call
  setTimeout(() => {
    dashboardStore.generateMockStats()
    isLoadingUserGrowth.value = false
    notifications.success('Datos actualizados correctamente')
  }, 1000)
}

const updateRevenueData = () => {
  // Actualizar datos según el timeframe seleccionado
  console.log('Updating revenue data for:', revenueTimeframe.value)
  dashboardStore.generateMockStats()
}

const viewAllActivity = () => {
  notifications.info('Redirigi endo a página de actividades...')
}

const getActivityIconClass = (type: string) => {
  const classes = {
    user: 'bg-blue-100 text-blue-600',
    course: 'bg-green-100 text-green-600',
    revenue: 'bg-yellow-100 text-yellow-600',
    content: 'bg-purple-100 text-purple-600'
  }
  return classes[type as keyof typeof classes] || 'bg-gray-100 text-gray-600'
}

const getBadgeClass = (type: string) => {
  const classes = {
    user: 'bg-blue-500',
    course: 'bg-green-500',
    revenue: 'bg-yellow-500',
    content: 'bg-purple-500'
  }
  return classes[type as keyof typeof classes] || 'bg-gray-500'
}

// Lifecycle
onMounted(() => {
  dashboardStore.generateMockStats()
})
</script>