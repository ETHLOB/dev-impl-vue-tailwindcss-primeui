<template>
  <div class="space-y-6">
    <!-- Header -->
    <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
      <div>
        <h2 class="text-xl font-semibold text-gray-900">Analytics y Métricas</h2>
        <p class="text-gray-600 mt-1">Análisis detallado de rendimiento</p>
      </div>
      
      <div class="flex gap-3">
        <Dropdown
          v-model="selectedTimeframe"
          :options="timeframeOptions"
          optionLabel="label"
          optionValue="value"
          class="w-40"
          @change="updateAnalytics"
        />
        <Button
          label="Exportar Reporte"
          icon="pi pi-download"
          outlined
          @click="exportReport"
        />
        <Button
          label="Actualizar"
          icon="pi pi-refresh"
          @click="refreshAnalytics"
          :loading="isLoading"
        />
      </div>
    </div>

    <!-- KPI Cards -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <Card class="card-shadow hover:card-shadow-lg transition-all duration-300">
        <template #content>
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm font-medium text-gray-600 mb-1">Total Usuarios</p>
              <p class="text-3xl font-bold text-blue-600">{{ kpis.totalUsers.toLocaleString() }}</p>
              <div class="flex items-center gap-1 mt-2">
                <Badge :value="`+${kpis.userGrowth}%`" class="bg-emerald-100 text-emerald-800" />
                <span class="text-xs text-gray-500">vs periodo anterior</span>
              </div>
            </div>
            <div class="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center">
              <i class="pi pi-users text-2xl text-blue-600"></i>
            </div>
          </div>
        </template>
      </Card>

      <Card class="card-shadow hover:card-shadow-lg transition-all duration-300">
        <template #content>
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm font-medium text-gray-600 mb-1">Sesiones Activas</p>
              <p class="text-3xl font-bold text-green-600">{{ kpis.activeSessions.toLocaleString() }}</p>
              <div class="flex items-center gap-1 mt-2">
                <Badge :value="`+${kpis.sessionGrowth}%`" class="bg-emerald-100 text-emerald-800" />
                <span class="text-xs text-gray-500">vs periodo anterior</span>
              </div>
            </div>
            <div class="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center">
              <i class="pi pi-chart-line text-2xl text-green-600"></i>
            </div>
          </div>
        </template>
      </Card>

      <Card class="card-shadow hover:card-shadow-lg transition-all duration-300">
        <template #content>
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm font-medium text-gray-600 mb-1">Tasa Conversión</p>
              <p class="text-3xl font-bold text-purple-600">{{ kpis.conversionRate }}%</p>
              <div class="flex items-center gap-1 mt-2">
                <Badge :value="`+${kpis.conversionGrowth}%`" class="bg-emerald-100 text-emerald-800" />
                <span class="text-xs text-gray-500">vs periodo anterior</span>
              </div>
            </div>
            <div class="w-12 h-12 bg-purple-50 rounded-xl flex items-center justify-center">
              <i class="pi pi-percentage text-2xl text-purple-600"></i>
            </div>
          </div>
        </template>
      </Card>

      <Card class="card-shadow hover:card-shadow-lg transition-all duration-300">
        <template #content>
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm font-medium text-gray-600 mb-1">Ingresos</p>
              <p class="text-3xl font-bold text-yellow-600">${{ kpis.revenue.toLocaleString() }}</p>
              <div class="flex items-center gap-1 mt-2">
                <Badge :value="`+${kpis.revenueGrowth}%`" class="bg-emerald-100 text-emerald-800" />
                <span class="text-xs text-gray-500">vs periodo anterior</span>
              </div>
            </div>
            <div class="w-12 h-12 bg-yellow-50 rounded-xl flex items-center justify-center">
              <i class="pi pi-dollar text-2xl text-yellow-600"></i>
            </div>
          </div>
        </template>
      </Card>
    </div>

    <!-- Charts Row 1 -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <!-- Traffic Analytics -->
      <Card>
        <template #title>
          <div class="flex items-center justify-between">
            <span>Tráfico del Sitio</span>
            <Dropdown
              v-model="trafficMetric"
              :options="trafficMetricOptions"
              optionLabel="label"
              optionValue="value"
              class="w-32"
              @change="updateTrafficChart"
            />
          </div>
        </template>
        <template #content>
          <div class="h-80">
            <Chart
              type="line"
              :data="trafficChartData"
              :options="lineChartOptions"
              class="h-full"
            />
          </div>
        </template>
      </Card>

      <!-- User Behavior -->
      <Card>
        <template #title>Comportamiento de Usuarios</template>
        <template #content>
          <div class="h-80">
            <Chart
              type="doughnut"
              :data="behaviorChartData"
              :options="doughnutChartOptions"
              class="h-full"
            />
          </div>
          <div class="grid grid-cols-2 gap-4 mt-4">
            <div class="text-center">
              <div class="text-2xl font-bold text-gray-900">{{ userMetrics.avgSessionDuration }}</div>
              <div class="text-sm text-gray-600">Duración promedio</div>
            </div>
            <div class="text-center">
              <div class="text-2xl font-bold text-gray-900">{{ userMetrics.bounceRate }}%</div>
              <div class="text-sm text-gray-600">Tasa de rebote</div>
            </div>
          </div>
        </template>
      </Card>
    </div>

    <!-- Charts Row 2 -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <!-- Revenue Analysis -->
      <Card class="lg:col-span-2">
        <template #title>Análisis de Ingresos</template>
        <template #content>
          <div class="h-80">
            <Chart
              type="bar"
              :data="revenueChartData"
              :options="barChartOptions"
              class="h-full"
            />
          </div>
        </template>
      </Card>

      <!-- Top Performance -->
      <Card>
        <template #title>Top Rendimiento</template>
        <template #content>
          <div class="space-y-4">
            <div>
              <h4 class="font-medium text-gray-900 mb-3">Cursos más populares</h4>
              <div class="space-y-2">
                <div
                  v-for="(course, index) in topCourses"
                  :key="index"
                  class="flex items-center justify-between p-2 rounded-lg hover:bg-gray-50"
                >
                  <div class="flex items-center gap-3">
                    <Badge :value="index + 1" class="bg-blue-100 text-blue-800" />
                    <div>
                      <div class="font-medium text-sm">{{ course.title }}</div>
                      <div class="text-xs text-gray-500">{{ course.students }} estudiantes</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <Divider />

            <div>
              <h4 class="font-medium text-gray-900 mb-3">Usuarios más activos</h4>
              <div class="space-y-2">
                <div
                  v-for="(user, index) in topUsers"
                  :key="index"
                  class="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50"
                >
                  <Avatar :label="user.name.charAt(0)" class="bg-purple-500" size="small" />
                  <div class="flex-1">
                    <div class="font-medium text-sm">{{ user.name }}</div>
                    <div class="text-xs text-gray-500">{{ user.activity }} acciones</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </template>
      </Card>
    </div>

    <!-- Detailed Tables -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <!-- Geographic Distribution -->
      <Card>
        <template #title>Distribución Geográfica</template>
        <template #content>
          <DataTable
            :value="geographicData"
            :rows="5"
            :paginator="true"
            responsiveLayout="stack"
            class="p-datatable-sm"
          >
            <Column field="country" header="País" sortable>
              <template #body="{ data }">
                <div class="flex items-center gap-2">
                  <img :src="data.flag" :alt="data.country" class="w-6 h-4 rounded" />
                  <span>{{ data.country }}</span>
                </div>
              </template>
            </Column>
            <Column field="users" header="Usuarios" sortable>
              <template #body="{ data }">
                {{ data.users.toLocaleString() }}
              </template>
            </Column>
            <Column field="percentage" header="%" sortable>
              <template #body="{ data }">
                <div class="flex items-center gap-2">
                  <ProgressBar :value="data.percentage" class="flex-1" style="height: 0.5rem" />
                  <span class="text-sm">{{ data.percentage }}%</span>
                </div>
              </template>
            </Column>
          </DataTable>
        </template>
      </Card>

      <!-- Device Analytics -->
      <Card>
        <template #title>Dispositivos</template>
        <template #content>
          <div class="space-y-4">
            <div
              v-for="device in deviceData"
              :key="device.type"
              class="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50"
            >
              <div class="flex items-center gap-3">
                <div class="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center">
                  <i :class="device.icon" class="text-blue-600"></i>
                </div>
                <div>
                  <div class="font-medium">{{ device.type }}</div>
                  <div class="text-sm text-gray-500">{{ device.users.toLocaleString() }} usuarios</div>
                </div>
              </div>
              <div class="text-right">
                <div class="font-medium">{{ device.percentage }}%</div>
                <div class="text-sm text-gray-500">del total</div>
              </div>
            </div>
          </div>
        </template>
      </Card>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import Card from 'primevue/card'
import Button from 'primevue/button'
import Dropdown from 'primevue/dropdown'
import Chart from 'primevue/chart'
import Badge from 'primevue/badge'
import Avatar from 'primevue/avatar'
import DataTable from 'primevue/datatable'
import Column from 'primevue/column'
import ProgressBar from 'primevue/progressbar'
import Divider from 'primevue/divider'
import { useNotifications } from '@/composables/useNotifications'

const notifications = useNotifications()

// Estado reactivo
const isLoading = ref(false)
const selectedTimeframe = ref('7d')
const trafficMetric = ref('pageviews')

// KPIs
const kpis = ref({
  totalUsers: 12567,
  userGrowth: 12.5,
  activeSessions: 1847,
  sessionGrowth: 8.3,
  conversionRate: 3.2,
  conversionGrowth: 15.7,
  revenue: 45890,
  revenueGrowth: 22.1
})

// User metrics
const userMetrics = ref({
  avgSessionDuration: '4m 32s',
  bounceRate: 31.2
})

// Opciones para dropdowns
const timeframeOptions = [
  { label: 'Última semana', value: '7d' },
  { label: 'Último mes', value: '30d' },
  { label: 'Últimos 3 meses', value: '90d' },
  { label: 'Último año', value: '365d' }
]

const trafficMetricOptions = [
  { label: 'Páginas vistas', value: 'pageviews' },
  { label: 'Usuarios únicos', value: 'users' },
  { label: 'Sesiones', value: 'sessions' }
]

// Datos mock para charts
const trafficChartData = ref({
  labels: ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'],
  datasets: [{
    label: 'Páginas vistas',
    data: [1200, 1900, 3000, 2500, 3200, 1800, 2400],
    borderColor: '#3b82f6',
    backgroundColor: 'rgba(59, 130, 246, 0.1)',
    fill: true,
    tension: 0.4
  }]
})

const behaviorChartData = ref({
  labels: ['Nuevos usuarios', 'Usuarios recurrentes', 'Usuarios inactivos'],
  datasets: [{
    data: [45, 35, 20],
    backgroundColor: ['#3b82f6', '#10b981', '#f59e0b']
  }]
})

const revenueChartData = ref({
  labels: ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun'],
  datasets: [{
    label: 'Ingresos ($)',
    data: [12000, 15000, 18000, 22000, 19000, 25000],
    backgroundColor: '#10b981'
  }]
})

// Top performance data
const topCourses = ref([
  { title: 'Vue.js Fundamentals', students: 1247 },
  { title: 'Advanced TypeScript', students: 892 },
  { title: 'UI/UX Design', students: 731 },
  { title: 'Digital Marketing', students: 654 }
])

const topUsers = ref([
  { name: 'Ana García', activity: 127 },
  { name: 'Carlos López', activity: 98 },
  { name: 'María Rodríguez', activity: 87 },
  { name: 'José Martínez', activity: 76 }
])

// Geographic data
const geographicData = ref([
  { country: 'España', users: 4250, percentage: 33.8, flag: 'https://flagcdn.com/w20/es.png' },
  { country: 'México', users: 3180, percentage: 25.3, flag: 'https://flagcdn.com/w20/mx.png' },
  { country: 'Argentina', users: 2890, percentage: 23.0, flag: 'https://flagcdn.com/w20/ar.png' },
  { country: 'Colombia', users: 1547, percentage: 12.3, flag: 'https://flagcdn.com/w20/co.png' },
  { country: 'Chile', users: 700, percentage: 5.6, flag: 'https://flagcdn.com/w20/cl.png' }
])

// Device data
const deviceData = ref([
  { type: 'Desktop', users: 6890, percentage: 54.8, icon: 'pi pi-desktop' },
  { type: 'Mobile', users: 4320, percentage: 34.4, icon: 'pi pi-mobile' },
  { type: 'Tablet', users: 1357, percentage: 10.8, icon: 'pi pi-tablet' }
])

// Chart options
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

const doughnutChartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      position: 'bottom' as const,
      labels: {
        usePointStyle: true,
        padding: 20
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

// Métodos
const updateAnalytics = () => {
  console.log('Updating analytics for timeframe:', selectedTimeframe.value)
  // Aquí iría la lógica para actualizar los datos según el timeframe
}

const updateTrafficChart = () => {
  console.log('Updating traffic chart for metric:', trafficMetric.value)
  // Aquí iría la lógica para actualizar el gráfico según la métrica seleccionada
}

const refreshAnalytics = async () => {
  isLoading.value = true
  
  // Simular loading
  setTimeout(() => {
    isLoading.value = false
    notifications.success('Analytics actualizados correctamente')
  }, 1500)
}

const exportReport = () => {
  notifications.info('Generando reporte de analytics...')
  
  // Simular export
  setTimeout(() => {
    notifications.success('Reporte exportado correctamente')
  }, 2000)
}

// Lifecycle
onMounted(() => {
  // Los datos ya están inicializados, pero aquí podrías cargar datos reales de una API
  console.log('Analytics view mounted')
})
</script>

<style scoped>
.card-shadow {
  box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06);
}

.card-shadow-lg {
  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
}
</style>