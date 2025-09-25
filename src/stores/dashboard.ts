import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { DashboardStats, ChartData } from '@/types'

export const useDashboardStore = defineStore('dashboard', () => {
  // Estado
  const stats = ref<DashboardStats>({
    totalUsers: 0,
    totalCourses: 0,
    totalPosts: 0,
    totalRevenue: 0,
    growthRate: {
      users: 0,
      courses: 0,
      posts: 0,
      revenue: 0
    }
  })

  const isLoading = ref(false)
  const error = ref<string | null>(null)

  // Datos para charts
  const userGrowthData = ref<ChartData>({
    labels: [],
    datasets: []
  })

  const revenueData = ref<ChartData>({
    labels: [],
    datasets: []
  })

  const coursePopularityData = ref<ChartData>({
    labels: [],
    datasets: []
  })

  // Computed
  const hasData = computed(() => 
    stats.value.totalUsers > 0 || 
    stats.value.totalCourses > 0 || 
    stats.value.totalPosts > 0
  )

  const growthTrend = computed(() => {
    const { growthRate } = stats.value
    const average = (growthRate.users + growthRate.courses + growthRate.posts + growthRate.revenue) / 4
    
    if (average > 10) return 'high'
    if (average > 5) return 'medium'
    if (average > 0) return 'low'
    return 'negative'
  })

  // Actions
  const updateStats = (newStats: Partial<DashboardStats>) => {
    stats.value = { ...stats.value, ...newStats }
  }

  const updateUserGrowthData = (data: ChartData) => {
    userGrowthData.value = data
  }

  const updateRevenueData = (data: ChartData) => {
    revenueData.value = data
  }

  const updateCoursePopularityData = (data: ChartData) => {
    coursePopularityData.value = data
  }

  const setLoading = (loading: boolean) => {
    isLoading.value = loading
  }

  const setError = (errorMessage: string | null) => {
    error.value = errorMessage
  }

  const generateMockStats = () => {
    // Generar datos mock para demostración
    const mockStats: DashboardStats = {
      totalUsers: Math.floor(Math.random() * 5000) + 1000,
      totalCourses: Math.floor(Math.random() * 200) + 50,
      totalPosts: Math.floor(Math.random() * 1000) + 100,
      totalRevenue: Math.floor(Math.random() * 100000) + 25000,
      growthRate: {
        users: Math.floor(Math.random() * 20) + 5,
        courses: Math.floor(Math.random() * 15) + 2,
        posts: Math.floor(Math.random() * 25) + 8,
        revenue: Math.floor(Math.random() * 30) + 10
      }
    }

    updateStats(mockStats)

    // Mock data para gráficos
    const months = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun']
    const userGrowth: ChartData = {
      labels: months,
      datasets: [{
        label: 'Usuarios Nuevos',
        data: months.map(() => Math.floor(Math.random() * 500) + 100),
        backgroundColor: '#3b82f6',
        borderColor: '#1d4ed8',
        borderWidth: 2,
        fill: false
      }]
    }

    const revenue: ChartData = {
      labels: months,
      datasets: [{
        label: 'Ingresos ($)',
        data: months.map(() => Math.floor(Math.random() * 10000) + 5000),
        backgroundColor: '#10b981',
        borderColor: '#059669',
        borderWidth: 2,
        fill: true
      }]
    }

    const courseCategories = ['Programación', 'Diseño', 'Marketing', 'Negocios', 'Data Science']
    const coursePopularity: ChartData = {
      labels: courseCategories,
      datasets: [{
        label: 'Cursos por Categoría',
        data: courseCategories.map(() => Math.floor(Math.random() * 50) + 10),
        backgroundColor: [
          '#3b82f6',
          '#10b981', 
          '#f59e0b',
          '#ef4444',
          '#8b5cf6'
        ]
      }]
    }

    updateUserGrowthData(userGrowth)
    updateRevenueData(revenue)
    updateCoursePopularityData(coursePopularity)
  }

  const reset = () => {
    stats.value = {
      totalUsers: 0,
      totalCourses: 0,
      totalPosts: 0,
      totalRevenue: 0,
      growthRate: {
        users: 0,
        courses: 0,
        posts: 0,
        revenue: 0
      }
    }
    userGrowthData.value = { labels: [], datasets: [] }
    revenueData.value = { labels: [], datasets: [] }
    coursePopularityData.value = { labels: [], datasets: [] }
    isLoading.value = false
    error.value = null
  }

  return {
    // Estado
    stats,
    isLoading,
    error,
    userGrowthData,
    revenueData,
    coursePopularityData,
    
    // Computed
    hasData,
    growthTrend,
    
    // Actions
    updateStats,
    updateUserGrowthData,
    updateRevenueData,
    updateCoursePopularityData,
    setLoading,
    setError,
    generateMockStats,
    reset
  }
})