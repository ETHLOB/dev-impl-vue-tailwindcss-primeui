<template>
  <div class="space-y-6">
    <!-- Header -->
    <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
      <div>
        <h2 class="text-xl font-semibold text-gray-900">Catálogo de Cursos</h2>
        <p class="text-gray-600 mt-1">{{ courses.length }} cursos disponibles</p>
      </div>
      
      <div class="flex gap-3">
        <Button
          label="Filtros"
          icon="pi pi-filter"
          outlined
          @click="showFilters = !showFilters"
        />
        <Button
          label="Nuevo Curso"
          icon="pi pi-plus"
          @click="openCourseDialog"
        />
      </div>
    </div>

    <!-- Filtros -->
    <Card v-show="showFilters">
      <template #content>
        <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div class="md:col-span-2">
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Buscar cursos
            </label>
            <span class="p-input-icon-left w-full">
              <i class="pi pi-search" />
              <InputText
                v-model="searchQuery"
                placeholder="Título, instructor, descripción..."
                class="w-full"
                @input="setSearchQuery(searchQuery)"
              />
            </span>
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Categoría
            </label>
            <Dropdown
              v-model="selectedCategory"
              :options="categoryOptions"
              optionLabel="label"
              optionValue="value"
              placeholder="Todas las categorías"
              class="w-full"
              showClear
              @change="handleCategoryFilter"
            />
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Nivel
            </label>
            <Dropdown
              v-model="selectedLevel"
              :options="levelOptions"
              optionLabel="label"
              optionValue="value"
              placeholder="Todos los niveles"
              class="w-full"
              showClear
              @change="handleLevelFilter"
            />
          </div>
        </div>
      </template>
    </Card>

    <!-- Loading skeleton -->
    <div v-if="isLoading" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div v-for="n in 6" :key="n" class="bg-white rounded-lg card-shadow p-6">
        <Skeleton height="200px" class="mb-4" />
        <Skeleton height="1.5rem" class="mb-2" />
        <Skeleton height="1rem" class="mb-4" />
        <div class="flex justify-between items-center">
          <Skeleton width="5rem" height="1.5rem" />
          <Skeleton width="3rem" height="2rem" />
        </div>
      </div>
    </div>

    <!-- Course Grid -->
    <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <CourseCard
        v-for="course in paginatedData"
        :key="course.id"
        :course="course"
        @view="viewCourse"
        @edit="editCourse"
        @delete="deleteCourse"
        @enroll="handleEnroll"
      />
    </div>

    <!-- Empty state -->
    <div v-if="!isLoading && paginatedData.length === 0" class="text-center py-16">
      <div class="w-24 h-24 mx-auto bg-gray-100 rounded-full flex items-center justify-center mb-4">
        <i class="pi pi-book text-4xl text-gray-400"></i>
      </div>
      <h3 class="text-lg font-medium text-gray-900 mb-2">No hay cursos disponibles</h3>
      <p class="text-gray-600 mb-6">No se encontraron cursos con los filtros aplicados</p>
      <Button
        label="Limpiar Filtros"
        icon="pi pi-filter-slash"
        @click="clearAllFilters"
      />
    </div>

    <!-- Paginación -->
    <div v-if="paginatedData.length > 0" class="flex justify-center">
      <Paginator
        :rows="pageSize"
        :totalRecords="paginationInfo.total"
        :first="(currentPage - 1) * pageSize"
        @page="goToPage($event.page + 1)"
      />
    </div>
  </div>

  <!-- Course Detail Dialog -->
  <Dialog
    v-model:visible="courseDetailVisible"
    :modal="true"
    :style="{ width: '80rem' }"
    :breakpoints="{ '1199px': '90vw', '575px': '95vw' }"
  >
    <template #header>
      <div class="flex items-center gap-2">
        <i class="pi pi-book text-xl"></i>
        <span class="font-semibold text-lg">Detalles del Curso</span>
      </div>
    </template>

    <CourseDetail
      v-if="selectedCourse"
      :course="selectedCourse"
      @close="courseDetailVisible = false"
      @enroll="handleEnroll"
    />
  </Dialog>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import Card from 'primevue/card'
import Button from 'primevue/button'
import InputText from 'primevue/inputtext'
import Dropdown from 'primevue/dropdown'
import Dialog from 'primevue/dialog'
import Skeleton from 'primevue/skeleton'
import Paginator from 'primevue/paginator'
import CourseCard from '@/components/ui/CourseCard.vue'
import CourseDetail from '@/components/ui/CourseDetail.vue'
import { useTable } from '@/composables/useTable'
import { useNotifications } from '@/composables/useNotifications'
import { useConfirm } from 'primevue/useconfirm'
import { apiService } from '@/services/apiService'
import type { Course } from '@/types'
import { COURSE_CATEGORIES, COURSE_LEVELS } from '@/constants'

// Estado reactivo
const courses = ref<Course[]>([])
const selectedCourse = ref<Course | null>(null)
const isLoading = ref(false)
const showFilters = ref(false)
const courseDetailVisible = ref(false)

// Filtros
const selectedCategory = ref<string | null>(null)
const selectedLevel = ref<string | null>(null)

// Composables
const notifications = useNotifications()
const confirm = useConfirm()

// Usar composable de tabla
const {
  currentPage,
  pageSize,
  searchQuery,
  paginatedData,
  paginationInfo,
  goToPage,
  setSearchQuery,
  addFilter,
  removeFilter,
  clearFilters
} = useTable<Course>({
  data: courses,
  defaultPageSize: 9 // 3x3 grid
})

// Opciones para dropdowns
const categoryOptions = [
  { label: 'Todas las categorías', value: null },
  ...COURSE_CATEGORIES
]

const levelOptions = [
  { label: 'Todos los niveles', value: null },
  ...COURSE_LEVELS
]

// Métodos
const loadCourses = async () => {
  try {
    isLoading.value = true
    courses.value = await apiService.getCourses()
  } catch (error) {
    notifications.error('Error al cargar cursos')
    console.error('Error loading courses:', error)
  } finally {
    isLoading.value = false
  }
}

const handleCategoryFilter = () => {
  if (selectedCategory.value) {
    addFilter({
      field: 'category',
      operator: 'equals',
      value: selectedCategory.value
    })
  } else {
    removeFilter('category')
  }
}

const handleLevelFilter = () => {
  if (selectedLevel.value) {
    addFilter({
      field: 'level',
      operator: 'equals',
      value: selectedLevel.value
    })
  } else {
    removeFilter('level')
  }
}

const clearAllFilters = () => {
  selectedCategory.value = null
  selectedLevel.value = null
  clearFilters()
}

// Acciones de curso
const viewCourse = (course: Course) => {
  selectedCourse.value = course
  courseDetailVisible.value = true
}

const editCourse = (course: Course) => {
  notifications.info(`Editando curso: ${course.title}`)
  // Aquí iría la lógica para abrir el formulario de edición
}

const deleteCourse = (course: Course) => {
  confirm.require({
    message: `¿Está seguro que desea eliminar el curso "${course.title}"?`,
    header: 'Confirmar eliminación',
    icon: 'pi pi-exclamation-triangle',
    rejectClass: 'p-button-secondary p-button-outlined',
    acceptClass: 'p-button-danger',
    accept: () => {
      courses.value = courses.value.filter(c => c.id !== course.id)
      notifications.success(`Curso "${course.title}" eliminado correctamente`)
    }
  })
}

const handleEnroll = (course: Course) => {
  notifications.success(`¡Te has inscrito al curso "${course.title}"!`)
}

const openCourseDialog = () => {
  notifications.info('Función de crear curso próximamente...')
}

// Lifecycle
onMounted(() => {
  loadCourses()
})
</script>