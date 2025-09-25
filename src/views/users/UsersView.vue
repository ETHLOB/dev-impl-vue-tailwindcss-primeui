<template>
  <div class="space-y-6">
    <!-- Header con acciones -->
    <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
      <div>
        <h2 class="text-xl font-semibold text-gray-900">Gestión de Usuarios</h2>
        <p class="text-gray-600 mt-1">{{ paginationInfo.total }} usuarios registrados</p>
      </div>
      
      <div class="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
        <Button
          label="Exportar CSV"
          icon="pi pi-download"
          outlined
          @click="exportToCSV"
          :loading="isExporting"
        />
        <Button
          label="Nuevo Usuario"
          icon="pi pi-plus"
          @click="() => openUserDialog()"
        />
      </div>
    </div>

    <!-- Filtros y búsqueda -->
    <Card>
      <template #content>
        <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
          <!-- Búsqueda global -->
          <div class="md:col-span-2">
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Buscar usuarios
            </label>
            <span class="p-input-icon-left w-full">
              <i class="pi pi-search" />
              <InputText
                v-model="searchQuery"
                placeholder="Nombre, email, teléfono..."
                class="w-full"
                @input="setSearchQuery(searchQuery)"
              />
            </span>
          </div>

          <!-- Filtro por rol -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Rol
            </label>
            <Dropdown
              v-model="selectedRole"
              :options="roleOptions"
              optionLabel="label"
              optionValue="value"
              placeholder="Todos los roles"
              class="w-full"
              showClear
              @change="handleRoleFilter"
            />
          </div>

          <!-- Filtro por estado -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Estado
            </label>
            <Dropdown
              v-model="selectedStatus"
              :options="statusOptions"
              optionLabel="label"
              optionValue="value"
              placeholder="Todos los estados"
              class="w-full"
              showClear
              @change="handleStatusFilter"
            />
          </div>
        </div>

        <!-- Botones de acción de filtros -->
        <div class="flex justify-end gap-2 mt-4">
          <Button
            label="Limpiar Filtros"
            icon="pi pi-filter-slash"
            text
            @click="clearAllFilters"
          />
        </div>
      </template>
    </Card>

    <!-- Tabla de usuarios -->
    <Card>
      <template #content>
        <DataTable
          v-model:selection="selectedUsers"
          :value="paginatedData"
          :loading="isLoading"
          showGridlines
          stripedRows
          responsiveLayout="stack"
          breakpoint="768px"
          class="p-datatable-sm"
        >
          <!-- Columna de selección -->
          <Column selectionMode="multiple" headerStyle="width: 3rem" />

          <!-- Avatar y nombre -->
          <Column field="name" header="Usuario" sortable>
            <template #body="{ data }">
              <div class="flex items-center gap-3">
                <Avatar
                  :image="data.avatar"
                  class="flex-shrink-0"
                  shape="circle"
                  size="normal"
                />
                <div>
                  <div class="font-medium text-gray-900">{{ data.name }}</div>
                  <div class="text-sm text-gray-500">@{{ data.username }}</div>
                </div>
              </div>
            </template>
          </Column>

          <!-- Contacto -->
          <Column field="email" header="Contacto" sortable>
            <template #body="{ data }">
              <div>
                <div class="text-sm font-medium text-gray-900">{{ data.email }}</div>
                <div class="text-sm text-gray-500">{{ data.phone }}</div>
              </div>
            </template>
          </Column>

          <!-- Rol -->
          <Column field="role" header="Rol" sortable>
            <template #body="{ data }">
              <Badge
                :value="getRoleLabel(data.role)"
                :class="getRoleBadgeClass(data.role)"
              />
            </template>
          </Column>

          <!-- Estado -->
          <Column field="status" header="Estado" sortable>
            <template #body="{ data }">
              <Badge
                :value="getStatusLabel(data.status)"
                :class="getStatusBadgeClass(data.status)"
              />
            </template>
          </Column>

          <!-- Empresa -->
          <Column field="company.name" header="Empresa" sortable>
            <template #body="{ data }">
              <div v-if="data.company">
                <div class="text-sm font-medium text-gray-900">{{ data.company.name }}</div>
                <div class="text-xs text-gray-500">{{ data.company.catchPhrase }}</div>
              </div>
            </template>
          </Column>

          <!-- Fecha de registro -->
          <Column field="createdAt" header="Registro" sortable>
            <template #body="{ data }">
              <div class="text-sm text-gray-900">
                {{ formatDate(data.createdAt) }}
              </div>
            </template>
          </Column>

          <!-- Acciones -->
          <Column header="Acciones" headerStyle="width: 8rem">
            <template #body="{ data }">
              <div class="flex gap-1">
                <Button
                  icon="pi pi-eye"
                  size="small"
                  text
                  rounded
                  @click="viewUser(data)"
                  v-tooltip="'Ver detalles'"
                />
                <Button
                  icon="pi pi-pencil"
                  size="small"
                  text
                  rounded
                  @click="editUser(data)"
                  v-tooltip="'Editar'"
                />
                <Button
                  icon="pi pi-trash"
                  size="small"
                  text
                  rounded
                  severity="danger"
                  @click="deleteUser(data)"
                  v-tooltip="'Eliminar'"
                />
              </div>
            </template>
          </Column>
        </DataTable>

        <!-- Paginación personalizada -->
        <div class="flex flex-col sm:flex-row justify-between items-center mt-6 gap-4">
          <div class="flex items-center gap-2">
            <label class="text-sm text-gray-600">Mostrar:</label>
            <Dropdown
              :modelValue="pageSize"
              :options="pageSizeOptions"
              @change="setPageSize($event.value)"
              class="w-20"
            />
            <span class="text-sm text-gray-600">
              de {{ paginationInfo.total }} resultados
            </span>
          </div>

          <Paginator
            :rows="pageSize"
            :totalRecords="paginationInfo.total"
            :first="(currentPage - 1) * pageSize"
            @page="goToPage($event.page + 1)"
            template="FirstPageLink PrevPageLink CurrentPageReport NextPageLink LastPageLink"
          />
        </div>
      </template>
    </Card>

    <!-- Acciones masivas -->
    <div v-if="selectedUsers.length > 0" class="fixed bottom-6 right-6">
      <Card class="card-shadow-lg">
        <template #content>
          <div class="flex items-center gap-4">
            <span class="text-sm font-medium">
              {{ selectedUsers.length }} seleccionado(s)
            </span>
            <div class="flex gap-2">
              <Button
                label="Activar"
                icon="pi pi-check"
                size="small"
                @click="bulkActivate"
              />
              <Button
                label="Desactivar"
                icon="pi pi-times"
                size="small"
                severity="warning"
                @click="bulkDeactivate"
              />
              <Button
                label="Eliminar"
                icon="pi pi-trash"
                size="small"
                severity="danger"
                @click="bulkDelete"
              />
            </div>
          </div>
        </template>
      </Card>
    </div>
  </div>

  <!-- Dialog para crear/editar usuario -->
  <UserDialog
    v-model:visible="userDialogVisible"
    :user="selectedUser"
    :mode="dialogMode"
    @save="handleUserSave"
  />
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import Card from 'primevue/card'
import Button from 'primevue/button'
import InputText from 'primevue/inputtext'
import Dropdown from 'primevue/dropdown'
import DataTable from 'primevue/datatable'
import Column from 'primevue/column'
import Avatar from 'primevue/avatar'
import Badge from 'primevue/badge'
import Paginator from 'primevue/paginator'
import UserDialog from '@/components/forms/UserDialog.vue'
import { useTable } from '@/composables/useTable'
import { useNotifications } from '@/composables/useNotifications'
import { useConfirm } from 'primevue/useconfirm'
import { apiService } from '@/services/apiService'
import type { User } from '@/types'
import { USER_ROLES } from '@/constants'

// Estado reactivo
const users = ref<User[]>([])
const selectedUsers = ref<User[]>([])
const selectedUser = ref<User | null>(null)
const isLoading = ref(false)
const isExporting = ref(false)
const userDialogVisible = ref(false)
const dialogMode = ref<'create' | 'edit' | 'view'>('create')

// Filtros
const selectedRole = ref<string | null>(null)
const selectedStatus = ref<string | null>(null)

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
  setPageSize,
  goToPage,
  setSearchQuery,
  addFilter,
  removeFilter,
  clearFilters
} = useTable<User>({
  data: users,
  defaultPageSize: 10
})

// Opciones para dropdowns
const roleOptions = [
  { label: 'Todos los roles', value: null },
  ...USER_ROLES
]

const statusOptions = [
  { label: 'Todos los estados', value: null },
  { label: 'Activo', value: 'active' },
  { label: 'Inactivo', value: 'inactive' },
  { label: 'Pendiente', value: 'pending' }
]

const pageSizeOptions = [
  { label: '5', value: 5 },
  { label: '10', value: 10 },
  { label: '25', value: 25 },
  { label: '50', value: 50 }
]

// Métodos
const loadUsers = async () => {
  try {
    isLoading.value = true
    users.value = await apiService.getUsers()
  } catch (error) {
    notifications.error('Error al cargar usuarios')
    console.error('Error loading users:', error)
  } finally {
    isLoading.value = false
  }
}

const handleRoleFilter = () => {
  if (selectedRole.value) {
    addFilter({
      field: 'role',
      operator: 'equals',
      value: selectedRole.value
    })
  } else {
    removeFilter('role')
  }
}

const handleStatusFilter = () => {
  if (selectedStatus.value) {
    addFilter({
      field: 'status',
      operator: 'equals',
      value: selectedStatus.value
    })
  } else {
    removeFilter('status')
  }
}

const clearAllFilters = () => {
  selectedRole.value = null
  selectedStatus.value = null
  clearFilters()
}

// Formatters
const getRoleLabel = (role: string) => {
  const roleObj = USER_ROLES.find(r => r.value === role)
  return roleObj?.label || role
}

const getRoleBadgeClass = (role: string) => {
  const classes = {
    admin: 'bg-red-100 text-red-800',
    instructor: 'bg-blue-100 text-blue-800',
    student: 'bg-green-100 text-green-800',
    guest: 'bg-gray-100 text-gray-800'
  }
  return classes[role as keyof typeof classes] || 'bg-gray-100 text-gray-800'
}

const getStatusLabel = (status: string) => {
  const labels = {
    active: 'Activo',
    inactive: 'Inactivo',
    pending: 'Pendiente'
  }
  return labels[status as keyof typeof labels] || status
}

const getStatusBadgeClass = (status: string) => {
  const classes = {
    active: 'bg-emerald-100 text-emerald-800',
    inactive: 'bg-red-100 text-red-800',
    pending: 'bg-yellow-100 text-yellow-800'
  }
  return classes[status as keyof typeof classes] || 'bg-gray-100 text-gray-800'
}

const formatDate = (dateString: string) => {
  return new Date(dateString).toLocaleDateString('es-ES', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  })
}

// Acciones
const openUserDialog = (mode: 'create' | 'edit' | 'view' = 'create', user: User | null = null) => {
  dialogMode.value = mode
  selectedUser.value = user
  userDialogVisible.value = true
}

const viewUser = (user: User) => {
  openUserDialog('view', user)
}

const editUser = (user: User) => {
  openUserDialog('edit', user)
}

const deleteUser = (user: User) => {
  confirm.require({
    message: `¿Está seguro que desea eliminar a ${user.name}?`,
    header: 'Confirmar eliminación',
    icon: 'pi pi-exclamation-triangle',
    rejectClass: 'p-button-secondary p-button-outlined',
    acceptClass: 'p-button-danger',
    accept: () => {
      // Simular eliminación
      users.value = users.value.filter(u => u.id !== user.id)
      notifications.success(`Usuario ${user.name} eliminado correctamente`)
    }
  })
}

const handleUserSave = (userData: Partial<User>) => {
  if (dialogMode.value === 'create') {
    // Simular creación
    const newUser: User = {
      id: Math.max(...users.value.map(u => u.id)) + 1,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      avatar: `https://i.pravatar.cc/150?u=${Date.now()}`,
      ...userData
    } as User
    
    users.value.unshift(newUser)
    notifications.success('Usuario creado correctamente')
  } else {
    // Simular edición
    const index = users.value.findIndex(u => u.id === selectedUser.value?.id)
    if (index !== -1) {
      users.value[index] = { ...users.value[index], ...userData }
      notifications.success('Usuario actualizado correctamente')
    }
  }
  
  userDialogVisible.value = false
}

// Acciones masivas
const bulkActivate = () => {
  selectedUsers.value.forEach(user => {
    const index = users.value.findIndex(u => u.id === user.id)
    if (index !== -1) {
      users.value[index].status = 'active'
    }
  })
  notifications.success(`${selectedUsers.value.length} usuarios activados`)
  selectedUsers.value = []
}

const bulkDeactivate = () => {
  selectedUsers.value.forEach(user => {
    const index = users.value.findIndex(u => u.id === user.id)
    if (index !== -1) {
      users.value[index].status = 'inactive'
    }
  })
  notifications.success(`${selectedUsers.value.length} usuarios desactivados`)
  selectedUsers.value = []
}

const bulkDelete = () => {
  confirm.require({
    message: `¿Está seguro que desea eliminar ${selectedUsers.value.length} usuarios?`,
    header: 'Confirmar eliminación masiva',
    icon: 'pi pi-exclamation-triangle',
    rejectClass: 'p-button-secondary p-button-outlined',
    acceptClass: 'p-button-danger',
    accept: () => {
      const idsToDelete = selectedUsers.value.map(u => u.id)
      users.value = users.value.filter(u => !idsToDelete.includes(u.id))
      notifications.success(`${selectedUsers.value.length} usuarios eliminados`)
      selectedUsers.value = []
    }
  })
}

const exportToCSV = () => {
  isExporting.value = true
  
  // Simular export
  setTimeout(() => {
    const csvContent = [
      ['Nombre', 'Email', 'Teléfono', 'Rol', 'Estado', 'Empresa'].join(','),
      ...paginatedData.value.map(user => [
        user.name,
        user.email,
        user.phone,
        user.role,
        user.status,
        user.company?.name || ''
      ].join(','))
    ].join('\n')
    
    const blob = new Blob([csvContent], { type: 'text/csv' })
    const url = window.URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'usuarios.csv'
    link.click()
    
    isExporting.value = false
    notifications.success('Archivo CSV generado correctamente')
  }, 1000)
}

// Lifecycle
onMounted(() => {
  loadUsers()
})
</script>