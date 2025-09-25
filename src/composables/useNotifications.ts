import { useToast } from 'primevue/usetoast'
import type { NotificationType } from '@/types'
import { NOTIFICATION_CONFIG } from '@/constants'

interface NotificationOptions {
  title?: string
  duration?: number
  closable?: boolean
  group?: string
}

export function useNotifications() {
  const toast = useToast()

  const showNotification = (
    message: string,
    type: NotificationType = 'info',
    options: NotificationOptions = {}
  ) => {
    const {
      title,
      duration,
      closable = true,
      group = 'app'
    } = options

    let life: number
    let severity: string

    switch (type) {
      case 'success':
        severity = 'success'
        life = duration || NOTIFICATION_CONFIG.SUCCESS_DURATION
        break
      case 'error':
        severity = 'error'
        life = duration || NOTIFICATION_CONFIG.ERROR_DURATION
        break
      case 'warn':
        severity = 'warn'
        life = duration || NOTIFICATION_CONFIG.DEFAULT_DURATION
        break
      default:
        severity = 'info'
        life = duration || NOTIFICATION_CONFIG.DEFAULT_DURATION
    }

    toast.add({
      severity,
      summary: title || getDefaultTitle(type),
      detail: message,
      life,
      closable,
      group
    })
  }

  const success = (message: string, options?: NotificationOptions) => {
    showNotification(message, 'success', options)
  }

  const error = (message: string, options?: NotificationOptions) => {
    showNotification(message, 'error', options)
  }

  const warning = (message: string, options?: NotificationOptions) => {
    showNotification(message, 'warn', options)
  }

  const info = (message: string, options?: NotificationOptions) => {
    showNotification(message, 'info', options)
  }

  const clear = (group = 'app') => {
    toast.removeGroup(group)
  }

  const clearAll = () => {
    toast.removeAllGroups()
  }

  const getDefaultTitle = (type: NotificationType): string => {
    switch (type) {
      case 'success':
        return 'Éxito'
      case 'error':
        return 'Error'
      case 'warn':
        return 'Advertencia'
      case 'info':
      default:
        return 'Información'
    }
  }

  return {
    showNotification,
    success,
    error,
    warning,
    info,
    clear,
    clearAll
  }
}