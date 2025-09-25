import { ref, computed, readonly } from 'vue'
import type { LoadingState, ApiResponse, ApiError } from '@/types'
import { API_CONFIG } from '@/constants'

interface UseApiOptions {
  immediate?: boolean
  onSuccess?: (data: any) => void
  onError?: (error: ApiError) => void
}

export function useApi<T>(
  url: string,
  options: UseApiOptions = {}
) {
  const { immediate = false, onSuccess, onError } = options
  
  const data = ref<T | null>(null)
  const error = ref<ApiError | null>(null)
  const loadingState = ref<LoadingState>('idle')
  
  const isLoading = computed(() => loadingState.value === 'loading')
  const isSuccess = computed(() => loadingState.value === 'success')
  const isError = computed(() => loadingState.value === 'error')
  const isIdle = computed(() => loadingState.value === 'idle')

  const execute = async (customUrl?: string): Promise<T | null> => {
    try {
      loadingState.value = 'loading'
      error.value = null
      
      const endpoint = customUrl || url
      const fullUrl = endpoint.startsWith('http') ? endpoint : `${API_CONFIG.BASE_URL}${endpoint}`
      
      const controller = new AbortController()
      const timeoutId = setTimeout(() => controller.abort(), API_CONFIG.TIMEOUT)
      
      const response = await fetch(fullUrl, {
        signal: controller.signal,
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        }
      })
      
      clearTimeout(timeoutId)
      
      if (!response.ok) {
        throw new Error(`HTTP Error: ${response.status} ${response.statusText}`)
      }
      
      const result = await response.json()
      data.value = result
      loadingState.value = 'success'
      
      onSuccess?.(result)
      return result
      
    } catch (err: any) {
      const apiError: ApiError = {
        code: err.name === 'AbortError' ? 408 : 500,
        message: err.name === 'AbortError' ? 'Request timeout' : err.message || 'Unknown error',
        details: err
      }
      
      error.value = apiError
      loadingState.value = 'error'
      onError?.(apiError)
      
      return null
    }
  }

  const post = async <TData = any>(payload: TData, customUrl?: string): Promise<T | null> => {
    try {
      loadingState.value = 'loading'
      error.value = null
      
      const endpoint = customUrl || url
      const fullUrl = endpoint.startsWith('http') ? endpoint : `${API_CONFIG.BASE_URL}${endpoint}`
      
      const response = await fetch(fullUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(payload)
      })
      
      if (!response.ok) {
        throw new Error(`HTTP Error: ${response.status} ${response.statusText}`)
      }
      
      const result = await response.json()
      data.value = result
      loadingState.value = 'success'
      
      onSuccess?.(result)
      return result
      
    } catch (err: any) {
      const apiError: ApiError = {
        code: 500,
        message: err.message || 'Unknown error',
        details: err
      }
      
      error.value = apiError
      loadingState.value = 'error'
      onError?.(apiError)
      
      return null
    }
  }

  const put = async <TData = any>(payload: TData, customUrl?: string): Promise<T | null> => {
    try {
      loadingState.value = 'loading'
      error.value = null
      
      const endpoint = customUrl || url
      const fullUrl = endpoint.startsWith('http') ? endpoint : `${API_CONFIG.BASE_URL}${endpoint}`
      
      const response = await fetch(fullUrl, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(payload)
      })
      
      if (!response.ok) {
        throw new Error(`HTTP Error: ${response.status} ${response.statusText}`)
      }
      
      const result = await response.json()
      data.value = result
      loadingState.value = 'success'
      
      onSuccess?.(result)
      return result
      
    } catch (err: any) {
      const apiError: ApiError = {
        code: 500,
        message: err.message || 'Unknown error',
        details: err
      }
      
      error.value = apiError
      loadingState.value = 'error'
      onError?.(apiError)
      
      return null
    }
  }

  const remove = async (customUrl?: string): Promise<boolean> => {
    try {
      loadingState.value = 'loading'
      error.value = null
      
      const endpoint = customUrl || url
      const fullUrl = endpoint.startsWith('http') ? endpoint : `${API_CONFIG.BASE_URL}${endpoint}`
      
      const response = await fetch(fullUrl, {
        method: 'DELETE',
        headers: {
          'Accept': 'application/json'
        }
      })
      
      if (!response.ok) {
        throw new Error(`HTTP Error: ${response.status} ${response.statusText}`)
      }
      
      loadingState.value = 'success'
      onSuccess?.(true)
      return true
      
    } catch (err: any) {
      const apiError: ApiError = {
        code: 500,
        message: err.message || 'Unknown error',
        details: err
      }
      
      error.value = apiError
      loadingState.value = 'error'
      onError?.(apiError)
      
      return false
    }
  }

  const reset = () => {
    data.value = null
    error.value = null
    loadingState.value = 'idle'
  }

  // Auto-ejecutar si se especifica immediate
  if (immediate) {
    execute()
  }

  return {
    // Estado
    data: readonly(data),
    error: readonly(error),
    loadingState: readonly(loadingState),
    
    // Computed
    isLoading,
    isSuccess,
    isError,
    isIdle,
    
    // Métodos
    execute,
    post,
    put,
    remove,
    reset
  }
}