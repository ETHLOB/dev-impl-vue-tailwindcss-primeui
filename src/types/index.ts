// ============= TIPOS BASE =============

export interface BaseEntity {
  id: number
  createdAt: string
  updatedAt: string
}

// ============= TIPOS DE USUARIO =============

export interface User extends BaseEntity {
  name: string
  username: string
  email: string
  phone: string
  website?: string
  address: Address
  company: Company
  avatar?: string
  status: UserStatus
  role: UserRole
}

export interface Address {
  street: string
  suite: string
  city: string
  zipcode: string
  geo: {
    lat: string
    lng: string
  }
}

export interface Company {
  name: string
  catchPhrase: string
  bs: string
}

export type UserStatus = 'active' | 'inactive' | 'pending'
export type UserRole = 'admin' | 'instructor' | 'student' | 'guest'

// ============= TIPOS DE CURSO =============

export interface Course extends BaseEntity {
  title: string
  description: string
  instructor: string
  duration: number // en minutos
  level: CourseLevel
  category: CourseCategory
  thumbnail: string
  price: number
  rating: number
  studentsCount: number
  tags: string[]
  status: CourseStatus
  lessons: Lesson[]
}

export interface Lesson {
  id: number
  title: string
  description: string
  duration: number
  videoUrl?: string
  type: LessonType
  order: number
}

export type CourseLevel = 'beginner' | 'intermediate' | 'advanced'
export type CourseCategory = 'programming' | 'design' | 'marketing' | 'business' | 'data-science'
export type CourseStatus = 'draft' | 'published' | 'archived'
export type LessonType = 'video' | 'article' | 'quiz' | 'project'

// ============= TIPOS DE POST/ARTÍCULO =============

export interface Post extends BaseEntity {
  userId: number
  title: string
  body: string
  category: PostCategory
  tags: string[]
  status: PostStatus
  likes: number
  views: number
  comments: Comment[]
}

export interface Comment extends BaseEntity {
  postId: number
  name: string
  email: string
  body: string
}

export type PostCategory = 'tutorial' | 'news' | 'announcement' | 'discussion'
export type PostStatus = 'draft' | 'published' | 'archived'

// ============= TIPOS DE ANALYTICS =============

export interface DashboardStats {
  totalUsers: number
  totalCourses: number
  totalPosts: number
  totalRevenue: number
  growthRate: {
    users: number
    courses: number
    posts: number
    revenue: number
  }
}

export interface ChartData {
  labels: string[]
  datasets: ChartDataset[]
}

export interface ChartDataset {
  label: string
  data: number[]
  backgroundColor?: string | string[]
  borderColor?: string
  borderWidth?: number
  fill?: boolean
}

// ============= TIPOS DE API =============

export interface ApiResponse<T> {
  data: T
  message?: string
  success: boolean
  pagination?: PaginationInfo
}

export interface PaginationInfo {
  page: number
  limit: number
  total: number
  totalPages: number
  hasNext: boolean
  hasPrev: boolean
}

export interface ApiError {
  code: number
  message: string
  details?: Record<string, any>
}

// ============= TIPOS DE FORMULARIOS =============

export interface FormField {
  name: string
  type: FormFieldType
  label: string
  placeholder?: string
  required?: boolean
  validation?: ValidationRule[]
  options?: SelectOption[]
}

export interface SelectOption {
  label: string
  value: string | number
  disabled?: boolean
}

export interface ValidationRule {
  type: 'required' | 'email' | 'minLength' | 'maxLength' | 'pattern'
  value?: any
  message: string
}

export type FormFieldType = 'text' | 'email' | 'password' | 'number' | 'select' | 'textarea' | 'checkbox' | 'radio' | 'date' | 'file'

// ============= TIPOS DE NOTIFICACIONES =============

export interface NotificationItem {
  id: string
  type: NotificationType
  title: string
  message: string
  timestamp: Date
  read: boolean
  action?: NotificationAction
}

export interface NotificationAction {
  label: string
  url: string
}

export type NotificationType = 'success' | 'info' | 'warn' | 'error'

// ============= TIPOS DE CONFIGURACIÓN =============

export interface AppConfig {
  theme: 'light' | 'dark' | 'auto'
  language: string
  timezone: string
  dateFormat: string
  currency: string
}

export interface TableConfig {
  sortable: boolean
  filterable: boolean
  paginated: boolean
  pageSize: number
  exportable: boolean
}

// ============= TIPOS UTILITARIOS =============

export type Loading = boolean
export type LoadingState = 'idle' | 'loading' | 'success' | 'error'

export interface LoadingStates {
  [key: string]: LoadingState
}

// Tipos helpers para componentes
export type ComponentSize = 'small' | 'medium' | 'large'
export type ComponentVariant = 'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'info'

// Tipos para filtros
export interface FilterOption {
  field: string
  operator: 'equals' | 'contains' | 'startsWith' | 'endsWith' | 'greaterThan' | 'lessThan'
  value: any
}

export interface SortOption {
  field: string
  direction: 'asc' | 'desc'
}