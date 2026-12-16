import { createCommunicationManager } from '~/services/communicationManager'

export function useItem(id) {
  const config = useRuntimeConfig()
  const api = createCommunicationManager(config)

  const { data: item, pending, error, refresh } = useAsyncData(
    `item-${id}`,
    () => api.getItemById(id)
  )

  return {
    item,
    pending,
    error,
    refresh
  }
}