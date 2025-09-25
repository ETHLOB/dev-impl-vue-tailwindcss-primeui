<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-50 px-4">
    <div class="max-w-md w-full text-center">
      <div class="mb-8">
        <div class="mx-auto w-24 h-24 bg-blue-100 rounded-full flex items-center justify-center mb-4">
          <i class="pi pi-exclamation-triangle text-4xl text-blue-600"></i>
        </div>
        <h1 class="text-6xl font-bold text-gray-900 mb-2">404</h1>
        <p class="text-xl text-gray-600 mb-4">Página no encontrada</p>
        <p class="text-gray-500 mb-8">
          Lo sentimos, la página que buscas no existe o ha sido movida.
        </p>
      </div>
      
      <div class="space-y-4">
        <Button 
          label="Volver al Dashboard" 
          icon="pi pi-home"
          @click="goToDashboard"
          class="w-full"
        />
        <Button 
          label="Ir Atrás" 
          icon="pi pi-arrow-left"
          @click="goBack"
          class="w-full"
          outlined
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
import Button from 'primevue/button'

const router = useRouter()

const goToDashboard = () => {
  router.push('/dashboard')
}

const goBack = () => {
  router.go(-1)
}
</script>