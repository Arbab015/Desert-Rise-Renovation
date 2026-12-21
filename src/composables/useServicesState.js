import { ref } from 'vue'

export const SERVICES_PAGE_SIZE = 9
// Module-level state so the header dropdown, cards and contact form stay in sync.
const visibleCount = ref(SERVICES_PAGE_SIZE)
const selectedService = ref('')

export function useServicesState() {
  const loadMore = () => {
    visibleCount.value += SERVICES_PAGE_SIZE
  }
  const showLess = () => {
    visibleCount.value = SERVICES_PAGE_SIZE
  }
  return { visibleCount, selectedService, loadMore, showLess, SERVICES_PAGE_SIZE }
}
