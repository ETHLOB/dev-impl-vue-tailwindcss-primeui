import type { CourseCategory, CourseLevel, UserRole, PostCategory } from '@/types'

// ============= CONFIGURACIÓN DE API =============

export const API_CONFIG = {
  BASE_URL: 'https://jsonplaceholder.typicode.com',
  ENDPOINTS: {
    USERS: '/users',
    POSTS: '/posts',
    COMMENTS: '/comments',
    ALBUMS: '/albums',
    PHOTOS: '/photos'
  },
  TIMEOUT: 10000
} as const

// ============= CONFIGURACIÓN DE RUTAS =============

export const ROUTES = {
  DASHBOARD: '/dashboard',
  USERS: '/users',
  COURSES: '/courses',
  ANALYTICS: '/analytics'
} as const

// ============= OPCIONES DE FILTRADO =============

export const USER_ROLES: { label: string; value: UserRole }[] = [
  { label: 'Administrador', value: 'admin' },
  { label: 'Instructor', value: 'instructor' },
  { label: 'Estudiante', value: 'student' },
  { label: 'Invitado', value: 'guest' }
]

export const COURSE_LEVELS: { label: string; value: CourseLevel }[] = [
  { label: 'Principiante', value: 'beginner' },
  { label: 'Intermedio', value: 'intermediate' },
  { label: 'Avanzado', value: 'advanced' }
]

export const COURSE_CATEGORIES: { label: string; value: CourseCategory }[] = [
  { label: 'Programación', value: 'programming' },
  { label: 'Diseño', value: 'design' },
  { label: 'Marketing', value: 'marketing' },
  { label: 'Negocios', value: 'business' },
  { label: 'Ciencia de Datos', value: 'data-science' }
]

export const POST_CATEGORIES: { label: string; value: PostCategory }[] = [
  { label: 'Tutorial', value: 'tutorial' },
  { label: 'Noticias', value: 'news' },
  { label: 'Anuncio', value: 'announcement' },
  { label: 'Discusión', value: 'discussion' }
]

// ============= CONFIGURACIÓN DE TABLAS =============

export const TABLE_CONFIG = {
  DEFAULT_PAGE_SIZE: 10,
  PAGE_SIZE_OPTIONS: [5, 10, 25, 50, 100],
  MAX_VISIBLE_PAGES: 7
} as const

// ============= CONFIGURACIÓN DE FORMULARIOS =============

export const VALIDATION_MESSAGES = {
  REQUIRED: 'Este campo es obligatorio',
  EMAIL: 'Ingrese un email válido',
  MIN_LENGTH: (min: number) => `Mínimo ${min} caracteres`,
  MAX_LENGTH: (max: number) => `Máximo ${max} caracteres`,
  PATTERN: 'Formato inválido'
} as const

// ============= CONFIGURACIÓN DE NOTIFICACIONES =============

export const NOTIFICATION_CONFIG = {
  DEFAULT_DURATION: 5000,
  SUCCESS_DURATION: 3000,
  ERROR_DURATION: 8000,
  MAX_NOTIFICATIONS: 5
} as const

// ============= CONFIGURACIÓN DE TEMA =============

export const THEME_CONFIG = {
  COLORS: {
    PRIMARY: '#3b82f6',
    SECONDARY: '#64748b',
    SUCCESS: '#10b981',
    WARNING: '#f59e0b',
    DANGER: '#ef4444',
    INFO: '#0ea5e9'
  },
  BREAKPOINTS: {
    SM: '640px',
    MD: '768px',
    LG: '1024px',
    XL: '1280px',
    '2XL': '1536px'
  }
} as const

// ============= CONFIGURACIÓN DE CHARTS =============

export const CHART_CONFIG = {
  COLORS: {
    PRIMARY: '#3b82f6',
    SECONDARY: '#64748b', 
    SUCCESS: '#10b981',
    WARNING: '#f59e0b',
    DANGER: '#ef4444',
    INFO: '#0ea5e9'
  },
  GRADIENTS: {
    PRIMARY: ['#3b82f6', '#1d4ed8'],
    SUCCESS: ['#10b981', '#059669'],
    WARNING: ['#f59e0b', '#d97706'],
    DANGER: ['#ef4444', '#dc2626']
  }
} as const

// ============= CONFIGURACIÓN DE MULTIMEDIA =============

export const MEDIA_CONFIG = {
  IMAGE: {
    MAX_SIZE: 5 * 1024 * 1024, // 5MB
    ALLOWED_TYPES: ['image/jpeg', 'image/png', 'image/webp', 'image/gif']
  },
  VIDEO: {
    MAX_SIZE: 100 * 1024 * 1024, // 100MB
    ALLOWED_TYPES: ['video/mp4', 'video/webm', 'video/ogg']
  },
  DOCUMENT: {
    MAX_SIZE: 10 * 1024 * 1024, // 10MB
    ALLOWED_TYPES: ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document']
  }
} as const

// ============= CONFIGURACIÓN DE ANIMACIONES =============

export const ANIMATION_CONFIG = {
  DURATION: {
    FAST: 200,
    NORMAL: 300,
    SLOW: 500
  },
  EASING: {
    EASE_IN: 'ease-in',
    EASE_OUT: 'ease-out',
    EASE_IN_OUT: 'ease-in-out'
  }
} as const

// ============= MENSAJES DE ESTADO =============

export const STATUS_MESSAGES = {
  LOADING: 'Cargando...',
  NO_DATA: 'No hay datos disponibles',
  ERROR: 'Ha ocurrido un error',
  SUCCESS: 'Operación exitosa',
  CONFIRM_DELETE: '¿Está seguro que desea eliminar este elemento?',
  UNSAVED_CHANGES: 'Tiene cambios sin guardar. ¿Desea continuar?'
} as const