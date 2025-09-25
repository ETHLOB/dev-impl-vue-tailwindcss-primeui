<template>
  <Card class="card-shadow hover:card-shadow-lg transition-all duration-300 cursor-pointer h-full">
    <template #header>
      <div class="relative">
        <img 
          :src="course.thumbnail" 
          :alt="course.title"
          class="w-full h-48 object-cover rounded-t-lg"
        />
        <div class="absolute top-3 left-3">
          <Badge 
            :value="getLevelLabel(course.level)" 
            :class="getLevelBadgeClass(course.level)"
          />
        </div>
        <div class="absolute top-3 right-3">
          <Badge 
            :value="getStatusLabel(course.status)" 
            :class="getStatusBadgeClass(course.status)"
          />
        </div>
        <div class="absolute bottom-3 right-3 bg-black bg-opacity-75 text-white px-2 py-1 rounded-md text-xs">
          {{ formatDuration(course.duration) }}
        </div>
      </div>
    </template>

    <template #title>
      <div class="px-4 pt-4">
        <h3 class="text-lg font-semibold text-gray-900 line-clamp-2 mb-2">
          {{ course.title }}
        </h3>
        <p class="text-sm text-gray-600 line-clamp-2 mb-3">
          {{ course.description }}
        </p>
      </div>
    </template>

    <template #content>
      <div class="px-4 pb-4 space-y-4">
        <!-- Instructor y rating -->
        <div class="flex items-center justify-between">
          <div class="flex items-center gap-2">
            <Avatar 
              :label="course.instructor.charAt(0)"
              class="bg-blue-500 flex-shrink-0"
              size="small"
            />
            <div>
              <div class="text-sm font-medium text-gray-900">{{ course.instructor }}</div>
              <div class="text-xs text-gray-500">Instructor</div>
            </div>
          </div>
          
          <div class="flex items-center gap-1">
            <div class="flex">
              <i 
                v-for="star in 5"
                :key="star"
                class="pi pi-star-fill text-yellow-400 text-xs"
                :class="{ 'text-gray-300': star > Math.floor(course.rating) }"
              ></i>
            </div>
            <span class="text-xs text-gray-600 ml-1">{{ course.rating }}</span>
          </div>
        </div>

        <!-- Categoría y estudiantes -->
        <div class="flex items-center justify-between text-sm">
          <Badge 
            :value="getCategoryLabel(course.category)" 
            class="bg-purple-100 text-purple-800"
          />
          <div class="flex items-center gap-1 text-gray-600">
            <i class="pi pi-users text-xs"></i>
            <span>{{ course.studentsCount.toLocaleString() }}</span>
          </div>
        </div>

        <!-- Tags -->
        <div class="flex flex-wrap gap-1">
          <Tag 
            v-for="tag in course.tags.slice(0, 3)" 
            :key="tag"
            :value="tag"
            class="text-xs"
            rounded
          />
          <Tag 
            v-if="course.tags.length > 3"
            :value="`+${course.tags.length - 3}`"
            class="text-xs"
            severity="secondary"
            rounded
          />
        </div>

        <!-- Precio y acciones -->
        <div class="flex items-center justify-between pt-3 border-t border-gray-100">
          <div>
            <div class="text-2xl font-bold text-green-600">${{ course.price }}</div>
            <div class="text-xs text-gray-500">Precio único</div>
          </div>
          
          <div class="flex gap-2">
            <Button 
              icon="pi pi-eye" 
              size="small"
              text 
              rounded
              @click.stop="$emit('view', course)"
              v-tooltip="'Ver detalles'"
            />
            <Button 
              icon="pi pi-pencil" 
              size="small"
              text 
              rounded
              @click.stop="$emit('edit', course)"
              v-tooltip="'Editar'"
            />
            <Button 
              icon="pi pi-trash" 
              size="small"
              text 
              rounded
              severity="danger"
              @click.stop="$emit('delete', course)"
              v-tooltip="'Eliminar'"
            />
          </div>
        </div>

        <!-- Botón de inscripción -->
        <Button 
          :label="course.status === 'published' ? 'Inscribirse' : 'No disponible'"
          :icon="course.status === 'published' ? 'pi pi-plus' : 'pi pi-lock'"
          :disabled="course.status !== 'published'"
          class="w-full"
          @click.stop="$emit('enroll', course)"
        />
      </div>
    </template>
  </Card>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import Card from 'primevue/card'
import Badge from 'primevue/badge'
import Avatar from 'primevue/avatar'
import Button from 'primevue/button'
import Tag from 'primevue/tag'
import type { Course } from '@/types'
import { COURSE_CATEGORIES, COURSE_LEVELS } from '@/constants'

interface Props {
  course: Course
}

interface Emits {
  (e: 'view', course: Course): void
  (e: 'edit', course: Course): void
  (e: 'delete', course: Course): void
  (e: 'enroll', course: Course): void
}

defineProps<Props>()
defineEmits<Emits>()

// Formatters
const formatDuration = (minutes: number): string => {
  const hours = Math.floor(minutes / 60)
  const mins = minutes % 60
  
  if (hours > 0) {
    return `${hours}h ${mins > 0 ? mins + 'm' : ''}`
  }
  return `${mins}m`
}

const getLevelLabel = (level: string): string => {
  const levelObj = COURSE_LEVELS.find(l => l.value === level)
  return levelObj?.label || level
}

const getLevelBadgeClass = (level: string): string => {
  const classes = {
    beginner: 'bg-green-100 text-green-800',
    intermediate: 'bg-yellow-100 text-yellow-800',
    advanced: 'bg-red-100 text-red-800'
  }
  return classes[level as keyof typeof classes] || 'bg-gray-100 text-gray-800'
}

const getCategoryLabel = (category: string): string => {
  const categoryObj = COURSE_CATEGORIES.find(c => c.value === category)
  return categoryObj?.label || category
}

const getStatusLabel = (status: string): string => {
  const labels = {
    published: 'Publicado',
    draft: 'Borrador',
    archived: 'Archivado'
  }
  return labels[status as keyof typeof labels] || status
}

const getStatusBadgeClass = (status: string): string => {
  const classes = {
    published: 'bg-emerald-100 text-emerald-800',
    draft: 'bg-yellow-100 text-yellow-800',
    archived: 'bg-gray-100 text-gray-800'
  }
  return classes[status as keyof typeof classes] || 'bg-gray-100 text-gray-800'
}
</script>

<style scoped>
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.card-shadow {
  box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06);
}

.card-shadow-lg {
  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
}
</style>