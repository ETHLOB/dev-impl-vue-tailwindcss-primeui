# 👨‍💻 Guía del Desarrollador

> **Documentación técnica completa** para desarrolladores que trabajarán con este MVP de dashboard

## 🎯 Filosofía de Desarrollo

Este proyecto sigue los principios de:
- **Clean Architecture**: Separación clara de responsabilidades
- **Composition over Inheritance**: Uso de composables en lugar de mixins
- **TypeScript First**: Tipado fuerte en toda la aplicación
- **Mobile First**: Diseño responsive desde el inicio
- **Performance First**: Optimizaciones desde el desarrollo

## 📐 Arquitectura Detallada

### 🏗️ Capas de la Aplicación

```
┌─────────────────────────────────────────┐
│                 Views                   │ ← Páginas principales
├─────────────────────────────────────────┤
│               Components                │ ← Componentes UI reutilizables
├─────────────────────────────────────────┤
│               Composables               │ ← Lógica de negocio reutilizable
├─────────────────────────────────────────┤
│                Services                 │ ← Comunicación con APIs
├─────────────────────────────────────────┤
│                 Stores                  │ ← Estado global (Pinia)
├─────────────────────────────────────────┤
│                 Types                   │ ← Definiciones TypeScript
└─────────────────────────────────────────┘
```

### 🔄 Flujo de Datos

```
API → Services → Stores ↔ Composables → Components → Views
```

## 📁 Estructura Detallada

```
src/
├── assets/
│   └── main.css                 # Tailwind base + custom styles
├── components/
│   ├── ui/                      # Componentes básicos reutilizables
│   │   ├── StatCard.vue        # Tarjetas de métricas
│   │   ├── CourseCard.vue      # Tarjetas de curso
│   │   └── CourseDetail.vue    # Detalle expandido de curso
│   ├── layout/                  # Componentes de layout
│   │   └── AppLayout.vue       # Layout principal de la app
│   └── forms/                   # Formularios complejos
│       └── UserDialog.vue      # Modal de usuario CRUD
├── composables/                 # Lógica reutilizable
│   ├── useApi.ts               # HTTP requests & caching
│   ├── useNotifications.ts     # Sistema de notificaciones
│   └── useTable.ts             # Lógica de tablas (filtros, paginación)
├── constants/                   # Configuraciones y constantes
│   └── index.ts                # Todas las constantes centralizadas
├── router/                      # Vue Router
│   └── index.ts                # Definición de rutas
├── services/                    # Servicios de API
│   └── apiService.ts           # Servicio principal de API
├── stores/                      # Pinia stores
│   └── dashboard.ts            # Store del dashboard
├── types/                       # TypeScript definitions
│   └── index.ts                # Todos los tipos de la aplicación
├── utils/                       # Utilidades generales
├── views/                       # Páginas principales
│   ├── dashboard/
│   │   └── DashboardView.vue   # Dashboard principal
│   ├── users/
│   │   └── UsersView.vue       # Gestión de usuarios
│   ├── courses/
│   │   └── CoursesView.vue     # Catálogo de cursos
│   ├── analytics/
│   │   └── AnalyticsView.vue   # Métricas y analytics
│   └── NotFoundView.vue        # Página 404
└── main.ts                      # Punto de entrada de la aplicación
```

## 🔧 Composables en Detalle

### `useApi.ts` - Cliente HTTP

```typescript
interface UseApiOptions {
  immediate?: boolean
  onSuccess?: (data: any) => void
  onError?: (error: ApiError) => void
}

export function useApi<T>(url: string, options?: UseApiOptions) {
  // Estados reactivos
  const data = ref<T | null>(null)
  const error = ref<ApiError | null>(null)
  const loadingState = ref<LoadingState>('idle')

  // Métodos HTTP
  const execute = async (customUrl?: string): Promise<T | null>
  const post = async <TData>(payload: TData): Promise<T | null>
  const put = async <TData>(payload: TData): Promise<T | null>
  const remove = async (): Promise<boolean>

  return {
    data: readonly(data),
    error: readonly(error),
    loadingState: readonly(loadingState),
    isLoading: computed(() => loadingState.value === 'loading'),
    execute,
    post,
    put,
    remove,
    reset
  }
}
```

**Uso:**
```typescript
const { data: users, isLoading, execute: loadUsers } = useApi<User[]>('/users')

onMounted(() => loadUsers())
```

### `useTable.ts` - Gestión de Tablas

Proporciona funcionalidades completas para tablas:

```typescript
export function useTable<T>(options: UseTableOptions<T>) {
  // Estados reactivos
  const currentPage = ref(1)
  const pageSize = ref(10)
  const filters = ref<FilterOption[]>([])
  const sortOptions = ref<SortOption[]>([])
  const searchQuery = ref('')

  // Computed data
  const filteredData = computed(() => /* lógica de filtrado */)
  const sortedData = computed(() => /* lógica de ordenamiento */)
  const paginatedData = computed(() => /* lógica de paginación */)

  // Métodos
  const goToPage = (page: number) => { /* ... */ }
  const addFilter = (filter: FilterOption) => { /* ... */ }
  const setSortField = (field: string, direction: 'asc' | 'desc') => { /* ... */ }

  return {
    // Estado
    currentPage, pageSize, searchQuery,
    // Data
    paginatedData, paginationInfo,
    // Métodos
    goToPage, addFilter, setSortField, clearFilters
  }
}
```

### `useNotifications.ts` - Sistema de Notificaciones

```typescript
export function useNotifications() {
  const success = (message: string, options?: NotificationOptions) => { /* ... */ }
  const error = (message: string, options?: NotificationOptions) => { /* ... */ }
  const warning = (message: string, options?: NotificationOptions) => { /* ... */ }
  const info = (message: string, options?: NotificationOptions) => { /* ... */ }

  return { success, error, warning, info, clear, clearAll }
}
```

## 🎨 Sistema de Diseño

### 🎨 Paleta de Colores

```css
:root {
  /* Primary Colors */
  --primary-50: #eff6ff;
  --primary-500: #3b82f6;
  --primary-600: #2563eb;
  
  /* Status Colors */
  --success: #10b981;
  --warning: #f59e0b;
  --danger: #ef4444;
  --info: #0ea5e9;
}
```

### 📏 Espaciado y Tipografía

```css
/* Tailwind Custom Utilities */
.card-shadow {
  box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06);
}

.text-gradient {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}
```

### 📱 Breakpoints

```typescript
const BREAKPOINTS = {
  SM: '640px',   // Móviles
  MD: '768px',   // Tablets
  LG: '1024px',  // Desktop pequeño
  XL: '1280px',  // Desktop
  '2XL': '1536px' // Desktop grande
}
```

## 📊 Gestión de Estado

### 🏪 Store de Dashboard

```typescript
export const useDashboardStore = defineStore('dashboard', () => {
  // Estado
  const stats = ref<DashboardStats>({ /* ... */ })
  const isLoading = ref(false)

  // Computed
  const hasData = computed(() => stats.value.totalUsers > 0)
  const growthTrend = computed(() => {
    const average = /* cálculo del promedio */
    return average > 10 ? 'high' : 'medium' /* ... */
  })

  // Actions
  const updateStats = (newStats: Partial<DashboardStats>) => {
    stats.value = { ...stats.value, ...newStats }
  }

  const generateMockStats = () => { /* ... */ }

  return {
    // Estado
    stats, isLoading,
    // Computed
    hasData, growthTrend,
    // Actions
    updateStats, generateMockStats
  }
})
```

## 🔐 Sistema de Tipos TypeScript

### 📝 Tipos Base

```typescript
interface BaseEntity {
  id: number
  createdAt: string
  updatedAt: string
}

interface User extends BaseEntity {
  name: string
  email: string
  role: UserRole
  status: UserStatus
  // ...
}

type UserRole = 'admin' | 'instructor' | 'student' | 'guest'
type UserStatus = 'active' | 'inactive' | 'pending'
```

### 📊 Tipos de API

```typescript
interface ApiResponse<T> {
  data: T
  message?: string
  success: boolean
  pagination?: PaginationInfo
}

interface ApiError {
  code: number
  message: string
  details?: Record<string, any>
}
```

### 🎯 Tipos de Componentes

```typescript
// Props interface
interface StatCardProps {
  title: string
  value: string | number
  icon: string
  color?: ComponentColor
  growth?: number
}

// Emits interface
interface StatCardEmits {
  (e: 'click'): void
}

type ComponentColor = 'blue' | 'green' | 'purple' | 'yellow' | 'red'
```

## 🚀 Optimizaciones de Performance

### 📦 Code Splitting

```typescript
// router/index.ts
const DashboardView = () => import('@/views/dashboard/DashboardView.vue')
const UsersView = () => import('@/views/users/UsersView.vue')
```

### 🔄 Lazy Loading de Componentes

```typescript
// Componente pesado cargado bajo demanda
const HeavyChart = defineAsyncComponent(() => 
  import('@/components/charts/HeavyChart.vue')
)
```

### 💾 Memoización

```typescript
const expensiveComputation = computed(() => {
  return heavyOperation(props.data)
})

// Con dependencias específicas
const memoizedData = computed(() => {
  return processData(rawData.value)
}, [rawData])
```

## 🧪 Estrategia de Testing

### 📋 Tipos de Tests

1. **Unit Tests**: Componentes individuales
2. **Integration Tests**: Flujos completos
3. **E2E Tests**: Experiencia de usuario

### 🔧 Setup de Testing

```typescript
// vitest.config.ts
import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts']
  }
})
```

### 📝 Ejemplo de Test

```typescript
// tests/components/StatCard.test.ts
import { mount } from '@vue/test-utils'
import StatCard from '@/components/ui/StatCard.vue'

describe('StatCard', () => {
  it('displays the correct title and value', () => {
    const wrapper = mount(StatCard, {
      props: {
        title: 'Users',
        value: 1234,
        icon: 'pi pi-users',
        color: 'blue'
      }
    })

    expect(wrapper.find('[data-test=\"title\"]').text()).toBe('Users')
    expect(wrapper.find('[data-test=\"value\"]').text()).toBe('1234')
  })
})
```

## 🛠️ Herramientas de Desarrollo

### 🔍 Debugging

```typescript
// main.ts - Solo en desarrollo
if (import.meta.env.DEV) {
  app.config.globalProperties.$log = console.log
  
  // Vue DevTools
  app.config.devtools = true
}
```

### 📊 Performance Monitoring

```typescript
// Performance tracking
const startTime = performance.now()

// Después de operación pesada
const endTime = performance.now()
console.log(`Operation took ${endTime - startTime} milliseconds`)
```

### 🚨 Error Handling

```typescript
// Global error handler
app.config.errorHandler = (error, instance, info) => {
  console.error('Global error:', error)
  console.error('Component instance:', instance)
  console.error('Error info:', info)
  
  // Enviar a servicio de logging en producción
  if (import.meta.env.PROD) {
    // logError(error, instance, info)
  }
}
```

## 🔒 Seguridad

### 🛡️ Validación de Input

```typescript
// Validación en composable
export function useFormValidation<T>(schema: ValidationSchema<T>) {
  const errors = ref<Record<string, string>>({})
  
  const validate = (data: T): boolean => {
    errors.value = {}
    
    for (const [field, rules] of Object.entries(schema)) {
      for (const rule of rules) {
        if (!rule.validate(data[field])) {
          errors.value[field] = rule.message
          break
        }
      }
    }
    
    return Object.keys(errors.value).length === 0
  }
  
  return { errors: readonly(errors), validate }
}
```

### 🔐 Sanitización

```typescript
// utils/sanitize.ts
export function sanitizeHTML(input: string): string {
  const div = document.createElement('div')
  div.textContent = input
  return div.innerHTML
}

export function sanitizeURL(url: string): string {
  try {
    const parsed = new URL(url)
    return ['http:', 'https:'].includes(parsed.protocol) ? url : '#'
  } catch {
    return '#'
  }
}
```

## 🚀 Deployment

### 🏗️ Build Optimization

```typescript
// vite.config.ts
export default defineConfig({
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['vue', 'vue-router', 'pinia'],
          ui: ['primevue', 'primeicons'],
          utils: ['chart.js']
        }
      }
    }
  }
})
```

### 📊 Bundle Analysis

```bash
# Analizar bundle size
npm run build -- --analyze

# O usando herramienta externa
npx vite-bundle-analyzer
```

## 🎯 Próximos Pasos

### 🚧 Roadmap Técnico

1. **Authentication System**
   ```typescript
   interface AuthStore {
     user: User | null
     isAuthenticated: boolean
     login(credentials: LoginCredentials): Promise<void>
     logout(): void
   }
   ```

2. **Real-time Updates**
   ```typescript
   // WebSocket integration
   const useWebSocket = (url: string) => {
     // Implementation
   }
   ```

3. **Offline Support**
   ```typescript
   // Service Worker + IndexedDB
   const useOfflineSync = () => {
     // Implementation
   }
   ```

## 📚 Referencias Adicionales

- [Vue.js Best Practices](https://vuejs.org/style-guide/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [PrimeVue Documentation](https://primevue.org/)
- [Tailwind CSS Best Practices](https://tailwindcss.com/docs/reusing-styles)
- [Vite Guide](https://vitejs.dev/guide/)

---

**¡Happy coding! 🚀**