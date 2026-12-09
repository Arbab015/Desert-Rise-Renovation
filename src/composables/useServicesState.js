import { ref } from 'vue'

export const STEP = 9
// Module-level state so the header dropdown, cards and contact form stay in sync.
const visibleCount = ref(STEP)
const selectedService = ref('')

export function useServicesState() {
  const loadMore = () => {
    visibleCount.value += STEP
  }
  const showLess = () => {
    visibleCount.value = STEP
  }
  return { visibleCount, selectedService, loadMore, showLess, STEP }
}
