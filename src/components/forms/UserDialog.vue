<template>
  <Dialog
    :visible="visible"
    @update:visible="$emit('update:visible', $event)"
    :modal="true"
    :style="{ width: '50rem' }"
    :breakpoints="{ '1199px': '75vw', '575px': '90vw' }"
  >
    <template #header>
      <div class="flex items-center gap-2">
        <i :class="dialogIcon" class="text-xl"></i>
        <span class="font-semibold text-lg">{{ dialogTitle }}</span>
      </div>
    </template>

    <div class="space-y-6 py-4">
      <!-- Información básica -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">
            Nombre completo *
          </label>
          <InputText
            v-model="formData.name"
            :disabled="isViewMode"
            placeholder="Ingrese el nombre completo"
            class="w-full"
            :class="{ 'p-invalid': errors.name }"
          />
          <small v-if="errors.name" class="p-error">{{ errors.name }}</small>
        </div>

        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">
            Nombre de usuario *
          </label>
          <InputText
            v-model="formData.username"
            :disabled="isViewMode"
            placeholder="Ingrese el username"
            class="w-full"
            :class="{ 'p-invalid': errors.username }"
          />
          <small v-if="errors.username" class="p-error">{{ errors.username }}</small>
        </div>

        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">
            Email *
          </label>
          <InputText
            v-model="formData.email"
            :disabled="isViewMode"
            type="email"
            placeholder="email@ejemplo.com"
            class="w-full"
            :class="{ 'p-invalid': errors.email }"
          />
          <small v-if="errors.email" class="p-error">{{ errors.email }}</small>
        </div>

        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">
            Teléfono
          </label>
          <InputText
            v-model="formData.phone"
            :disabled="isViewMode"
            placeholder="+1-555-123-4567"
            class="w-full"
          />
        </div>

        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">
            Sitio web
          </label>
          <InputText
            v-model="formData.website"
            :disabled="isViewMode"
            placeholder="https://ejemplo.com"
            class="w-full"
          />
        </div>

        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">
            Rol *
          </label>
          <Dropdown
            v-model="formData.role"
            :options="roleOptions"
            optionLabel="label"
            optionValue="value"
            :disabled="isViewMode"
            placeholder="Seleccionar rol"
            class="w-full"
            :class="{ 'p-invalid': errors.role }"
          />
          <small v-if="errors.role" class="p-error">{{ errors.role }}</small>
        </div>

        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">
            Estado
          </label>
          <Dropdown
            v-model="formData.status"
            :options="statusOptions"
            optionLabel="label"
            optionValue="value"
            :disabled="isViewMode"
            placeholder="Seleccionar estado"
            class="w-full"
          />
        </div>
      </div>

      <!-- Dirección -->
      <div v-if="showAddressSection">
        <h4 class="text-lg font-medium text-gray-900 mb-4">Dirección</h4>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Calle
            </label>
            <InputText
              v-model="formData.address!.street"
              :disabled="isViewMode"
              placeholder="123 Calle Principal"
              class="w-full"
            />
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Suite/Apt
            </label>
            <InputText
              v-model="formData.address!.suite"
              :disabled="isViewMode"
              placeholder="Apt. 4"
              class="w-full"
            />
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Ciudad
            </label>
            <InputText
              v-model="formData.address!.city"
              :disabled="isViewMode"
              placeholder="Ciudad"
              class="w-full"
            />
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Código postal
            </label>
            <InputText
              v-model="formData.address!.zipcode"
              :disabled="isViewMode"
              placeholder="12345"
              class="w-full"
            />
          </div>
        </div>
      </div>

      <!-- Información de la empresa -->
      <div v-if="showCompanySection">
        <h4 class="text-lg font-medium text-gray-900 mb-4">Empresa</h4>
        <div class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Nombre de la empresa
            </label>
            <InputText
              v-model="formData.company!.name"
              :disabled="isViewMode"
              placeholder="Nombre de la empresa"
              class="w-full"
            />
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Eslogan
            </label>
            <InputText
              v-model="formData.company!.catchPhrase"
              :disabled="isViewMode"
              placeholder="Eslogan de la empresa"
              class="w-full"
            />
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Descripción del negocio
            </label>
            <Textarea
              v-model="formData.company!.bs"
              :disabled="isViewMode"
              placeholder="Descripción del negocio"
              class="w-full"
              rows="3"
            />
          </div>
        </div>
      </div>
    </div>

    <template #footer>
      <div class="flex justify-between gap-3">
        <!-- Toggle sections -->
        <div v-if="!isViewMode" class="flex gap-2">
          <Button
            :label="showAddressSection ? 'Ocultar dirección' : 'Mostrar dirección'"
            :icon="showAddressSection ? 'pi pi-eye-slash' : 'pi pi-eye'"
            text
            size="small"
            @click="showAddressSection = !showAddressSection"
          />
          <Button
            :label="showCompanySection ? 'Ocultar empresa' : 'Mostrar empresa'"
            :icon="showCompanySection ? 'pi pi-eye-slash' : 'pi pi-eye'"
            text
            size="small"
            @click="showCompanySection = !showCompanySection"
          />
        </div>
        <div v-else></div>

        <!-- Action buttons -->
        <div class="flex gap-3">
          <Button
            label="Cancelar"
            icon="pi pi-times"
            text
            @click="handleCancel"
          />
          <Button
            v-if="!isViewMode"
            :label="isEditMode ? 'Actualizar' : 'Crear'"
            :icon="isEditMode ? 'pi pi-check' : 'pi pi-plus'"
            :loading="isSubmitting"
            @click="handleSubmit"
          />
        </div>
      </div>
    </template>
  </Dialog>
</template>

<script setup lang="ts">
import { ref, computed, watch, nextTick } from 'vue'
import Dialog from 'primevue/dialog'
import InputText from 'primevue/inputtext'
import Textarea from 'primevue/textarea'
import Dropdown from 'primevue/dropdown'
import Button from 'primevue/button'
import type { User, UserRole, UserStatus } from '@/types'
import { USER_ROLES } from '@/constants'

interface Props {
  visible: boolean
  user: User | null
  mode: 'create' | 'edit' | 'view'
}

interface Emits {
  (e: 'update:visible', value: boolean): void
  (e: 'save', data: Partial<User>): void
}

const props = defineProps<Props>()
const emit = defineEmits<Emits>()

// Estado reactivo
const isSubmitting = ref(false)
const showAddressSection = ref(false)
const showCompanySection = ref(false)
const errors = ref<Record<string, string>>({})

// Form data con valores por defecto
const defaultFormData = (): Partial<User> => ({
  name: '',
  username: '',
  email: '',
  phone: '',
  website: '',
  role: 'student' as UserRole,
  status: 'active' as UserStatus,
  address: {
    street: '',
    suite: '',
    city: '',
    zipcode: '',
    geo: { lat: '', lng: '' }
  },
  company: {
    name: '',
    catchPhrase: '',
    bs: ''
  }
})

const formData = ref<Partial<User>>(defaultFormData())

// Computed
const isViewMode = computed(() => props.mode === 'view')
const isEditMode = computed(() => props.mode === 'edit')
const isCreateMode = computed(() => props.mode === 'create')

const dialogTitle = computed(() => {
  switch (props.mode) {
    case 'create':
      return 'Crear Usuario'
    case 'edit':
      return 'Editar Usuario'
    case 'view':
      return 'Ver Usuario'
    default:
      return 'Usuario'
  }
})

const dialogIcon = computed(() => {
  switch (props.mode) {
    case 'create':
      return 'pi pi-user-plus'
    case 'edit':
      return 'pi pi-user-edit'
    case 'view':
      return 'pi pi-user'
    default:
      return 'pi pi-user'
  }
})

// Opciones para dropdowns
const roleOptions = USER_ROLES

const statusOptions = [
  { label: 'Activo', value: 'active' },
  { label: 'Inactivo', value: 'inactive' },
  { label: 'Pendiente', value: 'pending' }
]

// Watchers
watch(
  () => props.user,
  (newUser) => {
    if (newUser) {
      formData.value = {
        ...defaultFormData(),
        ...newUser,
        address: { ...defaultFormData().address, ...newUser.address },
        company: { ...defaultFormData().company, ...newUser.company }
      }
      
      // Mostrar secciones si hay datos
      showAddressSection.value = Boolean(newUser.address?.street || newUser.address?.city)
      showCompanySection.value = Boolean(newUser.company?.name)
    } else {
      formData.value = defaultFormData()
      showAddressSection.value = false
      showCompanySection.value = false
    }
    
    // Limpiar errores
    errors.value = {}
  },
  { immediate: true }
)

watch(
  () => props.visible,
  (newVisible) => {
    if (newVisible && isCreateMode.value) {
      // Reset form for create mode
      formData.value = defaultFormData()
      showAddressSection.value = false
      showCompanySection.value = false
      errors.value = {}
    }
  }
)

// Methods
const validateForm = (): boolean => {
  errors.value = {}

  if (!formData.value.name?.trim()) {
    errors.value.name = 'El nombre es obligatorio'
  }

  if (!formData.value.username?.trim()) {
    errors.value.username = 'El nombre de usuario es obligatorio'
  }

  if (!formData.value.email?.trim()) {
    errors.value.email = 'El email es obligatorio'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.value.email)) {
    errors.value.email = 'El email no tiene un formato válido'
  }

  if (!formData.value.role) {
    errors.value.role = 'El rol es obligatorio'
  }

  return Object.keys(errors.value).length === 0
}

const handleSubmit = async () => {
  if (!validateForm()) {
    return
  }

  isSubmitting.value = true

  try {
    // Simular delay de API
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    emit('save', formData.value)
  } catch (error) {
    console.error('Error submitting form:', error)
  } finally {
    isSubmitting.value = false
  }
}

const handleCancel = () => {
  emit('update:visible', false)
}
</script>

<style scoped>
.p-invalid {
  border-color: #ef4444;
}

.p-error {
  color: #ef4444;
  font-size: 0.875rem;
}
</style>