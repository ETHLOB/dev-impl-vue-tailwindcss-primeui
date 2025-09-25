<template>
  <div id="app" class="min-h-screen bg-gray-50">
    <!-- Toast Container para notificaciones globales -->
    <Toast position="top-right" />
    
    <!-- Modal de confirmación global -->
    <ConfirmDialog />
    
    <!-- Layout principal -->
    <AppLayout>
      <router-view v-slot="{ Component, route }">
        <transition
          name="fade"
          mode="out-in"
          appear
        >
          <component :is="Component" :key="route.path" />
        </transition>
      </router-view>
    </AppLayout>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import Toast from 'primevue/toast'
import ConfirmDialog from 'primevue/confirmdialog'
import AppLayout from '@/components/layout/AppLayout.vue'

onMounted(() => {
  console.log('🎯 Dashboard MVP iniciado exitosamente!')
  console.log('📚 Stack: Vue 3 + TypeScript + Vite + Tailwind v4 + PrimeVue')
})
</script>

<style scoped>
/* Transiciones para cambio de rutas */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>