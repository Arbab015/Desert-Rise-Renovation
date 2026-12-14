import { ref } from 'vue'

export const chatOpen = ref(false)

export function openChat() {
  chatOpen.value = true
}

export function closeChat() {
  chatOpen.value = false
}
