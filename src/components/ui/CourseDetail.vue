<template>
  <div class="space-y-6">
    <!-- Header -->
    <div class="flex flex-col lg:flex-row gap-6">
      <!-- Course Image -->
      <div class="lg:w-1/3">
        <img 
          :src="course.thumbnail" 
          :alt="course.title"
          class="w-full h-64 lg:h-80 object-cover rounded-lg"
        />
      </div>

      <!-- Course Info -->
      <div class="lg:w-2/3 space-y-4">
        <div>
          <h1 class="text-3xl font-bold text-gray-900 mb-2">{{ course.title }}</h1>
          <p class="text-lg text-gray-600">{{ course.description }}</p>
        </div>

        <!-- Meta information -->
        <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div class="text-center p-3 bg-gray-50 rounded-lg">
            <div class="text-2xl font-bold text-blue-600">{{ course.studentsCount.toLocaleString() }}</div>
            <div class="text-sm text-gray-600">Estudiantes</div>
          </div>
          <div class="text-center p-3 bg-gray-50 rounded-lg">
            <div class="text-2xl font-bold text-green-600">{{ formatDuration(course.duration) }}</div>
            <div class="text-sm text-gray-600">Duración</div>
          </div>
          <div class="text-center p-3 bg-gray-50 rounded-lg">
            <div class="text-2xl font-bold text-purple-600">{{ course.lessons.length }}</div>
            <div class="text-sm text-gray-600">Lecciones</div>
          </div>
          <div class="text-center p-3 bg-gray-50 rounded-lg">
            <div class="flex items-center justify-center gap-1">
              <i class="pi pi-star-fill text-yellow-400"></i>
              <span class="text-2xl font-bold text-gray-900">{{ course.rating }}</span>
            </div>
            <div class="text-sm text-gray-600">Rating</div>
          </div>
        </div>

        <!-- Badges -->
        <div class="flex flex-wrap gap-2">
          <Badge :value="getLevelLabel(course.level)" :class="getLevelBadgeClass(course.level)" />
          <Badge :value="getCategoryLabel(course.category)" class="bg-purple-100 text-purple-800" />
          <Badge :value="getStatusLabel(course.status)" :class="getStatusBadgeClass(course.status)" />
        </div>

        <!-- Instructor -->
        <div class="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
          <Avatar :label="course.instructor.charAt(0)" class="bg-blue-500" size="large" />
          <div>
            <div class="font-semibold text-gray-900">{{ course.instructor }}</div>
            <div class="text-sm text-gray-600">Instructor del curso</div>
          </div>
        </div>

        <!-- Price and Actions -->
        <div class="flex items-center justify-between p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg">
          <div>
            <div class="text-3xl font-bold text-green-600">${{ course.price }}</div>
            <div class="text-sm text-gray-600">Precio único • Acceso de por vida</div>
          </div>
          <Button 
            :label="course.status === 'published' ? 'Inscribirse Ahora' : 'No disponible'"
            :icon="course.status === 'published' ? 'pi pi-shopping-cart' : 'pi pi-lock'"
            :disabled="course.status !== 'published'"
            size="large"
            @click="$emit('enroll', course)"
          />
        </div>
      </div>
    </div>

    <!-- Course Content Tabs -->
    <TabView>
      <!-- Contenido del curso -->
      <TabPanel value="0" header="Contenido" leftIcon="pi pi-list">
        <div class="space-y-4">
          <div class="flex items-center justify-between mb-4">
            <h3 class="text-lg font-semibold">Lecciones del curso</h3>
            <div class="text-sm text-gray-600">
              {{ course.lessons.length }} lecciones • {{ formatDuration(course.duration) }} total
            </div>
          </div>

          <Accordion :multiple="true">
            <AccordionTab 
              v-for="(lesson, index) in course.lessons" 
              :key="lesson.id"
            >
              <template #header>
                <div class="flex items-center justify-between w-full pr-4">
                  <div class="flex items-center gap-3">
                    <div class="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-medium">
                      {{ index + 1 }}
                    </div>
                    <div>
                      <div class="font-medium">{{ lesson.title }}</div>
                      <div class="text-sm text-gray-500">{{ formatDuration(lesson.duration) }}</div>
                    </div>
                  </div>
                  <div class="flex items-center gap-2">
                    <Badge 
                      :value="getLessonTypeLabel(lesson.type)" 
                      :class="getLessonTypeBadgeClass(lesson.type)"
                      class="text-xs"
                    />
                  </div>
                </div>
              </template>
              <div class="pt-4">
                <p class="text-gray-600 mb-4">{{ lesson.description }}</p>
                <div v-if="lesson.videoUrl" class="aspect-video bg-gray-100 rounded-lg flex items-center justify-center">
                  <div class="text-center">
                    <i class="pi pi-play-circle text-4xl text-blue-600 mb-2"></i>
                    <div class="text-sm text-gray-600">Video de la lección</div>
                  </div>
                </div>
              </div>
            </AccordionTab>
          </Accordion>
        </div>
      </TabPanel>

      <!-- Descripción detallada -->
      <TabPanel value="1" header="Descripción" leftIcon="pi pi-info-circle">
        <div class="prose max-w-none">
          <h3>Acerca de este curso</h3>
          <p>{{ course.description }}</p>
          
          <h3>Lo que aprenderás</h3>
          <ul>
            <li v-for="tag in course.tags" :key="tag">
              Dominar {{ tag }} y sus mejores prácticas
            </li>
          </ul>

          <h3>Requisitos</h3>
          <ul>
            <li>Conocimientos básicos de programación (recomendado)</li>
            <li>Una computadora con acceso a internet</li>
            <li>Ganas de aprender y practicar</li>
          </ul>

          <h3>¿Para quién es este curso?</h3>
          <ul>
            <li>Desarrolladores que quieren mejorar sus habilidades</li>
            <li>Estudiantes de informática o carreras relacionadas</li>
            <li>Profesionales que buscan actualizar sus conocimientos</li>
          </ul>
        </div>
      </TabPanel>

      <!-- Reseñas -->
      <TabPanel value="2" header="Reseñas" leftIcon="pi pi-star">
        <div class="space-y-6">
          <!-- Rating summary -->
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div class="text-center">
              <div class="text-6xl font-bold text-gray-900 mb-2">{{ course.rating }}</div>
              <div class="flex justify-center mb-2">
                <i 
                  v-for="star in 5"
                  :key="star"
                  class="pi pi-star-fill text-yellow-400 text-xl"
                  :class="{ 'text-gray-300': star > Math.floor(course.rating) }"
                ></i>
              </div>
              <div class="text-gray-600">Rating promedio</div>
            </div>
            
            <div class="space-y-2">
              <div v-for="rating in 5" :key="rating" class="flex items-center gap-3">
                <div class="flex">
                  <i 
                    v-for="star in rating"
                    :key="star"
                    class="pi pi-star-fill text-yellow-400 text-sm"
                  ></i>
                  <i 
                    v-for="star in 5 - rating"
                    :key="star + 10"
                    class="pi pi-star text-gray-300 text-sm"
                  ></i>
                </div>
                <ProgressBar :value="getRandomPercentage()" class="flex-1" style="height: 0.5rem" />
                <span class="text-sm text-gray-600 w-12">{{ getRandomPercentage() }}%</span>
              </div>
            </div>
          </div>

          <!-- Sample reviews -->
          <Divider />
          
          <div class="space-y-4">
            <div 
              v-for="(review, index) in sampleReviews" 
              :key="index"
              class="p-4 border rounded-lg"
            >
              <div class="flex items-start gap-3">
                <Avatar :label="review.name.charAt(0)" class="bg-purple-500 flex-shrink-0" />
                <div class="flex-1">
                  <div class="flex items-center gap-2 mb-1">
                    <span class="font-medium">{{ review.name }}</span>
                    <div class="flex">
                      <i 
                        v-for="star in 5"
                        :key="star"
                        class="pi pi-star-fill text-yellow-400 text-sm"
                        :class="{ 'text-gray-300': star > review.rating }"
                      ></i>
                    </div>
                  </div>
                  <p class="text-gray-600 mb-2">{{ review.comment }}</p>
                  <div class="text-xs text-gray-500">{{ review.date }}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </TabPanel>
    </TabView>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import Badge from 'primevue/badge'
import Avatar from 'primevue/avatar'
import Button from 'primevue/button'
import TabView from 'primevue/tabview'
import TabPanel from 'primevue/tabpanel'
import Accordion from 'primevue/accordion'
import AccordionTab from 'primevue/accordiontab'
import ProgressBar from 'primevue/progressbar'
import Divider from 'primevue/divider'
import type { Course } from '@/types'
import { COURSE_CATEGORIES, COURSE_LEVELS } from '@/constants'

interface Props {
  course: Course
}

interface Emits {
  (e: 'close'): void
  (e: 'enroll', course: Course): void
}

defineProps<Props>()
defineEmits<Emits>()

// Sample reviews data
const sampleReviews = [
  {
    name: 'Juan Pérez',
    rating: 5,
    comment: 'Excelente curso, muy bien explicado y con ejemplos prácticos.',
    date: 'Hace 2 días'
  },
  {
    name: 'María González',
    rating: 4,
    comment: 'Buen contenido, aunque me hubiera gustado más práctica.',
    date: 'Hace 1 semana'
  },
  {
    name: 'Carlos Rodríguez',
    rating: 5,
    comment: 'Perfecto para principiantes. El instructor explica muy bien.',
    date: 'Hace 2 semanas'
  }
]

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

const getLessonTypeLabel = (type: string): string => {
  const labels = {
    video: 'Video',
    article: 'Artículo',
    quiz: 'Quiz',
    project: 'Proyecto'
  }
  return labels[type as keyof typeof labels] || type
}

const getLessonTypeBadgeClass = (type: string): string => {
  const classes = {
    video: 'bg-blue-100 text-blue-800',
    article: 'bg-green-100 text-green-800',
    quiz: 'bg-orange-100 text-orange-800',
    project: 'bg-purple-100 text-purple-800'
  }
  return classes[type as keyof typeof classes] || 'bg-gray-100 text-gray-800'
}

const getRandomPercentage = (): number => {
  return Math.floor(Math.random() * 50) + 10
}
</script>

<style scoped>
.prose {
  line-height: 1.75;
}

.prose h3 {
  font-size: 1.25rem;
  font-weight: 600;
  margin-top: 2rem;
  margin-bottom: 1rem;
  color: #374151;
}

.prose ul {
  margin: 1rem 0;
  padding-left: 1.5rem;
}

.prose li {
  margin: 0.5rem 0;
  color: #6b7280;
}
</style>