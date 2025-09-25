import { ref, computed, watch, type Ref } from 'vue'
import type { FilterOption, SortOption, PaginationInfo } from '@/types'
import { TABLE_CONFIG } from '@/constants'

interface UseTableOptions<T> {
  data: Ref<T[]>
  defaultPageSize?: number
  defaultSortField?: keyof T
  defaultSortDirection?: 'asc' | 'desc'
}

export function useTable<T extends Record<string, any>>(
  options: UseTableOptions<T>
) {
  const { 
    data, 
    defaultPageSize = TABLE_CONFIG.DEFAULT_PAGE_SIZE,
    defaultSortField,
    defaultSortDirection = 'asc'
  } = options

  // Estado reactivo
  const currentPage = ref(1)
  const pageSize = ref(defaultPageSize)
  const filters = ref<FilterOption[]>([])
  const sortOptions = ref<SortOption[]>(
    defaultSortField 
      ? [{ field: String(defaultSortField), direction: defaultSortDirection }]
      : []
  )
  const searchQuery = ref('')

  // Datos filtrados
  const filteredData = computed(() => {
    let result = [...data.value]

    // Aplicar búsqueda global
    if (searchQuery.value) {
      const query = searchQuery.value.toLowerCase()
      result = result.filter(item =>
        Object.values(item).some(value =>
          String(value).toLowerCase().includes(query)
        )
      )
    }

    // Aplicar filtros específicos
    filters.value.forEach(filter => {
      result = result.filter(item => {
        const fieldValue = item[filter.field]
        const filterValue = filter.value

        switch (filter.operator) {
          case 'equals':
            return fieldValue === filterValue
          case 'contains':
            return String(fieldValue).toLowerCase().includes(String(filterValue).toLowerCase())
          case 'startsWith':
            return String(fieldValue).toLowerCase().startsWith(String(filterValue).toLowerCase())
          case 'endsWith':
            return String(fieldValue).toLowerCase().endsWith(String(filterValue).toLowerCase())
          case 'greaterThan':
            return Number(fieldValue) > Number(filterValue)
          case 'lessThan':
            return Number(fieldValue) < Number(filterValue)
          default:
            return true
        }
      })
    })

    return result
  })

  // Datos ordenados
  const sortedData = computed(() => {
    if (sortOptions.value.length === 0) return filteredData.value

    return [...filteredData.value].sort((a, b) => {
      for (const sortOption of sortOptions.value) {
        const aValue = a[sortOption.field]
        const bValue = b[sortOption.field]
        
        let comparison = 0
        
        if (aValue < bValue) comparison = -1
        else if (aValue > bValue) comparison = 1
        
        if (comparison !== 0) {
          return sortOption.direction === 'desc' ? -comparison : comparison
        }
      }
      return 0
    })
  })

  // Información de paginación
  const paginationInfo = computed<PaginationInfo>(() => {
    const total = sortedData.value.length
    const totalPages = Math.ceil(total / pageSize.value) || 1
    const startIndex = (currentPage.value - 1) * pageSize.value
    const endIndex = Math.min(startIndex + pageSize.value - 1, total - 1)

    return {
      page: currentPage.value,
      limit: pageSize.value,
      total,
      totalPages,
      hasNext: currentPage.value < totalPages,
      hasPrev: currentPage.value > 1
    }
  })

  // Datos paginados
  const paginatedData = computed(() => {
    const start = (currentPage.value - 1) * pageSize.value
    const end = start + pageSize.value
    return sortedData.value.slice(start, end)
  })

  // Métodos de paginación
  const goToPage = (page: number) => {
    const totalPages = paginationInfo.value.totalPages
    if (page >= 1 && page <= totalPages) {
      currentPage.value = page
    }
  }

  const nextPage = () => {
    if (paginationInfo.value.hasNext) {
      currentPage.value++
    }
  }

  const prevPage = () => {
    if (paginationInfo.value.hasPrev) {
      currentPage.value--
    }
  }

  const setPageSize = (size: number) => {
    pageSize.value = size
    currentPage.value = 1 // Reset a la primera página
  }

  // Métodos de ordenamiento
  const setSortField = (field: string, direction: 'asc' | 'desc' = 'asc') => {
    const existingIndex = sortOptions.value.findIndex(s => s.field === field)
    
    if (existingIndex >= 0) {
      // Toggle direction si es el mismo campo
      if (sortOptions.value[existingIndex].direction === direction) {
        direction = direction === 'asc' ? 'desc' : 'asc'
      }
      sortOptions.value[existingIndex] = { field, direction }
    } else {
      // Reemplazar ordenamiento (single column sort)
      sortOptions.value = [{ field, direction }]
    }
    
    currentPage.value = 1 // Reset a la primera página
  }

  const addSort = (field: string, direction: 'asc' | 'desc' = 'asc') => {
    const existingIndex = sortOptions.value.findIndex(s => s.field === field)
    
    if (existingIndex >= 0) {
      sortOptions.value[existingIndex] = { field, direction }
    } else {
      sortOptions.value.push({ field, direction })
    }
    
    currentPage.value = 1
  }

  const clearSort = () => {
    sortOptions.value = []
    currentPage.value = 1
  }

  // Métodos de filtrado
  const addFilter = (filter: FilterOption) => {
    const existingIndex = filters.value.findIndex(f => f.field === filter.field)
    
    if (existingIndex >= 0) {
      filters.value[existingIndex] = filter
    } else {
      filters.value.push(filter)
    }
    
    currentPage.value = 1
  }

  const removeFilter = (field: string) => {
    filters.value = filters.value.filter(f => f.field !== field)
    currentPage.value = 1
  }

  const clearFilters = () => {
    filters.value = []
    searchQuery.value = ''
    currentPage.value = 1
  }

  const setSearchQuery = (query: string) => {
    searchQuery.value = query
    currentPage.value = 1
  }

  // Reset cuando cambian los datos
  watch(
    () => data.value.length,
    () => {
      currentPage.value = 1
    }
  )

  return {
    // Estado
    currentPage,
    pageSize,
    filters,
    sortOptions,
    searchQuery,
    
    // Computed
    filteredData,
    sortedData,
    paginatedData,
    paginationInfo,
    
    // Métodos de paginación
    goToPage,
    nextPage,
    prevPage,
    setPageSize,
    
    // Métodos de ordenamiento
    setSortField,
    addSort,
    clearSort,
    
    // Métodos de filtrado
    addFilter,
    removeFilter,
    clearFilters,
    setSearchQuery
  }
}