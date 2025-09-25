<template>
  <Card class="card-shadow hover:card-shadow-lg transition-all duration-300 cursor-pointer">
    <template #content>
      <div class="flex items-center justify-between">
        <div class="flex-1">
          <p class="text-sm font-medium text-gray-600 mb-1">{{ title }}</p>
          <p class="text-2xl font-bold text-gray-900 mb-2">{{ value }}</p>
          
          <div v-if="growth !== undefined" class="flex items-center gap-1">
            <div 
              class="flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium"
              :class="growthColorClass"
            >
              <i :class="growthIcon" class="text-xs"></i>
              <span>{{ Math.abs(growth) }}%</span>
            </div>
            <span class="text-xs text-gray-500">{{ growthLabel }}</span>
          </div>
        </div>
        
        <div class="flex-shrink-0">
          <div 
            class="w-12 h-12 rounded-xl flex items-center justify-center"
            :class="iconBackgroundClass"
          >
            <i :class="icon" class="text-xl" :style="{ color: iconColor }"></i>
          </div>
        </div>
      </div>
    </template>
  </Card>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import Card from 'primevue/card'

interface Props {
  title: string
  value: string | number
  icon: string
  color?: 'blue' | 'green' | 'purple' | 'yellow' | 'red'
  growth?: number
  growthLabel?: string
}

const props = withDefaults(defineProps<Props>(), {
  color: 'blue'
})

const colorMap = {
  blue: {
    icon: '#3b82f6',
    background: 'bg-blue-50',
    growth: {
      positive: 'bg-emerald-100 text-emerald-700',
      negative: 'bg-red-100 text-red-700'
    }
  },
  green: {
    icon: '#10b981',
    background: 'bg-emerald-50',
    growth: {
      positive: 'bg-emerald-100 text-emerald-700',
      negative: 'bg-red-100 text-red-700'
    }
  },
  purple: {
    icon: '#8b5cf6',
    background: 'bg-purple-50',
    growth: {
      positive: 'bg-emerald-100 text-emerald-700',
      negative: 'bg-red-100 text-red-700'
    }
  },
  yellow: {
    icon: '#f59e0b',
    background: 'bg-amber-50',
    growth: {
      positive: 'bg-emerald-100 text-emerald-700',
      negative: 'bg-red-100 text-red-700'
    }
  },
  red: {
    icon: '#ef4444',
    background: 'bg-red-50',
    growth: {
      positive: 'bg-emerald-100 text-emerald-700',
      negative: 'bg-red-100 text-red-700'
    }
  }
}

const iconColor = computed(() => colorMap[props.color].icon)
const iconBackgroundClass = computed(() => colorMap[props.color].background)

const growthColorClass = computed(() => {
  if (props.growth === undefined) return ''
  
  return props.growth >= 0 
    ? colorMap[props.color].growth.positive
    : colorMap[props.color].growth.negative
})

const growthIcon = computed(() => {
  if (props.growth === undefined) return ''
  
  return props.growth >= 0 ? 'pi pi-arrow-up' : 'pi pi-arrow-down'
})
</script>

<style scoped>
.card-shadow {
  box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06);
}

.card-shadow-lg {
  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
}

.card:hover {
  transform: translateY(-1px);
}
</style>