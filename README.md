# 🎯 Dashboard MVP | Vue.js + PrimeVue + Tailwind v4

> **MVP educativo de dashboard moderno** construido con las tecnologías más actuales del ecosistema Vue.js

## 📋 Índice

- [🎯 Dashboard MVP | Vue.js + PrimeVue + Tailwind v4](#-dashboard-mvp--vuejs--primevue--tailwind-v4)
  - [📋 Índice](#-índice)
  - [🚀 Características](#-características)
  - [🛠️ Stack Tecnológico](#️-stack-tecnológico)
  - [📁 Estructura del Proyecto](#-estructura-del-proyecto)
  - [🏃‍♂️ Inicio Rápido](#️-inicio-rápido)
  - [🎨 Guía de Desarrollo](#-guía-de-desarrollo)
  - [📚 Documentación de Componentes](#-documentación-de-componentes)
  - [🔧 Scripts Disponibles](#-scripts-disponibles)
  - [🎯 Mejores Prácticas](#-mejores-prácticas)
  - [🐛 Resolución de Problemas](#-resolución-de-problemas)
  - [📞 Soporte](#-soporte)

## 🚀 Características

### 🎨 **Interfaz de Usuario Moderna**
- Dashboard interactivo con métricas en tiempo real
- Componentes de PrimeVue con tema personalizado
- Diseño responsive con Tailwind CSS v4
- Animaciones y transiciones suaves

### 🏗️ **Arquitectura Robusta**
- TypeScript con tipado estricto
- Arquitectura de componentes escalable
- Composables reutilizables
- Gestión de estado con Pinia

### 🔧 **Herramientas de Desarrollo**
- Vite para desarrollo rápido
- ESLint y Prettier configurados
- Hot Module Replacement
- Build optimizado para producción

### 📊 **Funcionalidades del Dashboard**
- **Dashboard Principal**: Métricas, gráficos y actividad reciente
- **Gestión de Usuarios**: CRUD completo con filtros y paginación
- **Catálogo de Cursos**: Vista de grilla con detalles expandibles
- **Analytics**: Métricas avanzadas con múltiples visualizaciones

## 🛠️ Stack Tecnológico

| Tecnología | Versión | Propósito |
|------------|---------|-----------|
| **Vue.js** | v3.4+ | Framework reactivo principal |
| **TypeScript** | v5.4+ | Tipado estático |
| **Vite** | v5.1+ | Build tool y dev server |
| **Tailwind CSS** | v4.0+ | Framework CSS utilitario |
| **PrimeVue** | v4.3+ | Biblioteca de componentes UI |
| **Pinia** | v2.1+ | Gestión de estado |
| **Vue Router** | v4.3+ | Enrutamiento SPA |
| **Chart.js** | v4.5+ | Gráficos y visualizaciones |

## 📁 Estructura del Proyecto

```
src/
├── assets/             # Archivos estáticos y CSS
├── components/         # Componentes Vue reutilizables
│   ├── ui/            # Componentes de interfaz
│   ├── layout/        # Componentes de layout
│   └── forms/         # Formularios complejos
├── composables/       # Lógica reutilizable
├── constants/         # Constantes y configuraciones
├── router/           # Configuración de rutas
├── services/         # Servicios de API
├── stores/           # Stores de Pinia
├── types/            # Definiciones de TypeScript
├── utils/            # Utilidades generales
└── views/            # Páginas principales
```

## 🏃‍♂️ Inicio Rápido

### Prerrequisitos

- Node.js 18+ 
- npm 9+ o yarn

### Instalación

```bash
# 1. Clonar el repositorio
git clone <url-del-repositorio>
cd vue-dashboard-mvp

# 2. Instalar dependencias
npm install

# 3. Ejecutar servidor de desarrollo
npm run dev

# 4. Abrir en el navegador
# http://localhost:5173
```

### Build para Producción

```bash
# Construir para producción
npm run build

# Previsualizar build
npm run preview
```

## 🎨 Guía de Desarrollo

### 🔧 Configuración del Entorno

1. **Variables de Entorno**
   ```bash
   # .env.local
   VITE_API_BASE_URL=https://jsonplaceholder.typicode.com
   VITE_APP_TITLE=Dashboard MVP
   ```

2. **Configuración de VSCode** (recomendada)
   ```json
   {
     \"recommendations\": [
       \"vue.volar\",
       \"esbenp.prettier-vscode\",
       \"dbaeumer.vscode-eslint\"
     ]
   }
   ```

### 🎯 Creación de Componentes

#### Estructura Recomendada
```vue
<template>
  <!-- Template con clases de Tailwind -->
</template>

<script setup lang=\"ts\">
// Imports
// Props/Emits interfaces
// Composables
// Estado reactivo
// Computed properties
// Methods
// Lifecycle hooks
</script>

<style scoped>
/* Estilos específicos del componente */
</style>
```

#### Ejemplo de Componente
```vue
<template>
  <Card class=\"p-4\">
    <template #title>{{ title }}</template>
    <template #content>
      <p>{{ content }}</p>
      <Button @click=\"handleClick\" :loading=\"isLoading\">
        Acción
      </Button>
    </template>
  </Card>
</template>

<script setup lang=\"ts\">
import { ref } from 'vue'
import Card from 'primevue/card'
import Button from 'primevue/button'

interface Props {
  title: string
  content: string
}

interface Emits {
  (e: 'action-completed'): void
}

const props = defineProps<Props>()
const emit = defineEmits<Emits>()

const isLoading = ref(false)

const handleClick = async () => {
  isLoading.value = true
  // Lógica de la acción
  emit('action-completed')
  isLoading.value = false
}
</script>
```

### 🔄 Uso de Composables

Los composables son funciones reutilizables que encapsulan lógica reactiva:

```typescript
// composables/useApi.ts
export function useApi<T>(url: string) {
  const data = ref<T | null>(null)
  const isLoading = ref(false)
  const error = ref<string | null>(null)

  const execute = async () => {
    // Lógica de API
  }

  return { data, isLoading, error, execute }
}

// En el componente
const { data: users, isLoading, execute: loadUsers } = useApi<User[]>('/users')
```

## 📚 Documentación de Componentes

### 🏠 Layout Components

#### `AppLayout.vue`
Layout principal de la aplicación con sidebar y header responsive.

**Props:** Ninguna
**Slots:** `default` - Contenido principal

#### `Sidebar.vue`
Barra lateral de navegación con menú colapsible.

### 🎯 UI Components

#### `StatCard.vue`
Tarjeta de estadística con métricas y crecimiento.

**Props:**
- `title: string` - Título de la métrica
- `value: string | number` - Valor principal
- `icon: string` - Clase del ícono
- `color?: string` - Color del tema
- `growth?: number` - Porcentaje de crecimiento

#### `CourseCard.vue`
Tarjeta de curso con información y acciones.

**Props:**
- `course: Course` - Objeto del curso

**Emits:**
- `view` - Ver detalles
- `edit` - Editar curso
- `delete` - Eliminar curso
- `enroll` - Inscribirse

### 📝 Form Components

#### `UserDialog.vue`
Dialog modal para crear/editar usuarios.

**Props:**
- `visible: boolean` - Visibilidad del dialog
- `user: User | null` - Usuario a editar
- `mode: 'create' | 'edit' | 'view'` - Modo del formulario

**Emits:**
- `update:visible` - Cambio de visibilidad
- `save` - Guardar usuario

## 🔧 Scripts Disponibles

```bash
# Desarrollo
npm run dev              # Servidor de desarrollo
npm run type-check       # Verificación de tipos
npm run lint             # Linting con ESLint
npm run format           # Formateo con Prettier

# Testing
npm run test:unit        # Tests unitarios
npm run test:e2e         # Tests end-to-end

# Build
npm run build            # Build para producción
npm run preview          # Vista previa del build
```

## 🎯 Mejores Prácticas

### 📝 TypeScript

1. **Tipado de Props y Emits**
   ```typescript
   interface Props {
     title: string
     optional?: boolean
   }
   
   interface Emits {
     (e: 'update', value: string): void
   }
   ```

2. **Uso de Tipos Personalizados**
   ```typescript
   import type { User, Course } from '@/types'
   
   const users = ref<User[]>([])
   ```

### 🎨 Tailwind CSS

1. **Clases de Utilidad**
   ```html
   <div class=\"bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow\">
   ```

2. **Variables CSS Personalizadas**
   ```css
   :root {
     --primary-50: #eff6ff;
     --primary-500: #3b82f6;
   }
   ```

### 🔧 Composables

1. **Naming Convention**
   - Prefijo `use` (ej. `useApi`, `useTable`)
   - Descriptivo y específico

2. **Return Object**
   ```typescript
   return {
     // Estado
     data: readonly(data),
     isLoading,
     
     // Métodos
     execute,
     reset
   }
   ```

### 🏗️ Arquitectura

1. **Separación de Responsabilidades**
   - Componentes solo UI
   - Lógica en composables
   - Estado global en stores

2. **Imports Organizados**
   ```typescript
   // 1. Vue core
   import { ref, computed } from 'vue'
   
   // 2. External libraries
   import Button from 'primevue/button'
   
   // 3. Internal modules
   import { useApi } from '@/composables/useApi'
   import type { User } from '@/types'
   ```

## 🐛 Resolución de Problemas

### Problemas Comunes

#### 🚫 Error de Importación de PrimeVue
```bash
Error: Cannot resolve component 'Button'
```

**Solución:**
```typescript
// Importar explícitamente
import Button from 'primevue/button'
```

#### 🎨 Estilos de Tailwind no Aplicados
```bash
Class 'bg-blue-500' not applied
```

**Solución:**
1. Verificar importación en `main.ts`:
   ```typescript
   import './assets/main.css'
   ```

2. Verificar configuración de Vite:
   ```typescript
   import tailwindcss from '@tailwindcss/vite'
   
   export default defineConfig({
     plugins: [vue(), tailwindcss()]
   })
   ```

#### 📊 Charts no Renderizados
```bash
Chart component not displaying
```

**Solución:**
```bash
npm install chart.js
```

### 🔧 Herramientas de Debugging

1. **Vue DevTools**
   - Instalar extensión del navegador
   - Inspeccionar estado de componentes

2. **TypeScript Errors**
   ```bash
   npm run type-check
   ```

3. **Linting Issues**
   ```bash
   npm run lint --fix
   ```

## 📞 Soporte

### 📖 Documentación Oficial

- [Vue.js 3](https://vuejs.org/guide/)
- [PrimeVue](https://primevue.org/getting-started/)
- [Tailwind CSS v4](https://tailwindcss.com/docs)
- [Vite](https://vitejs.dev/guide/)
- [TypeScript](https://www.typescriptlang.org/docs/)

### 🤝 Contribuir

1. Fork el proyecto
2. Crear branch feature (`git checkout -b feature/amazing-feature`)
3. Commit cambios (`git commit -m 'Add amazing feature'`)
4. Push al branch (`git push origin feature/amazing-feature`)
5. Abrir Pull Request

### 📋 Roadmap

- [ ] Autenticación y autorización
- [ ] Tests unitarios completos
- [ ] PWA capabilities
- [ ] Modo oscuro
- [ ] Internacionalización (i18n)
- [ ] Gestión avanzada de roles
- [ ] API real backend
- [ ] Docker containerización

---

**Desarrollado con ❤️ para aprender Vue.js, PrimeVue y Tailwind CSS v4**

> **Nota**: Este es un proyecto educativo diseñado para demostrar las mejores prácticas y patrones modernos de desarrollo frontend.