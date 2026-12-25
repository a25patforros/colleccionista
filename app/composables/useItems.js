import { createCommunicationManager } from '~/services/communicationManager'

export function useItem(id) {
  const config = useRuntimeConfig()
  const api = createCommunicationManager(config)

  const { data: item, pending, error, refresh } = useAsyncData(
    `item-${id}`,
    async () => {
      try {
        return await api.getItemById(id)
      } catch (err) {
        // Si el libro no existe
        if (err.response?.status === 404) {
          return { notFound: true }
        }

        // Los demás errores se mantienen como errores normales
        throw err
      }
    }
  )

  return {
    item,
    pending,
    error,
    refresh
  }
}