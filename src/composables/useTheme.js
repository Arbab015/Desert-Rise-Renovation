import { ref } from 'vue'
import { storage } from '@/utils/storage'
import { switchTheme } from '@/utils/themeTransition'

const theme = ref(document.documentElement.dataset.theme || 'light')

export function useTheme() {
  function setTheme(value, trigger) {
    switchTheme(value, trigger, () => {
      theme.value = value
      document.documentElement.dataset.theme = value
      storage.set('drr-theme', value)
    })
  }
  const toggleTheme = (event) => setTheme(theme.value === 'dark' ? 'light' : 'dark', event?.currentTarget)
  return { theme, setTheme, toggleTheme }
}
