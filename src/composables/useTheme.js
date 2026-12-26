import { ref } from 'vue'
import { storage } from '@/utils/storage'
import { switchTheme } from '@/utils/themeTransition'

const KEY = 'drr-theme'
const mq = window.matchMedia('(prefers-color-scheme: dark)')
const theme = ref(document.documentElement.dataset.theme || (mq.matches ? 'dark' : 'light'))

function apply(value) {
  theme.value = value
  document.documentElement.dataset.theme = value
}

mq.addEventListener('change', (e) => {
  if (storage.get(KEY)) return
  apply(e.matches ? 'dark' : 'light')
})

export function useTheme() {
  function setTheme(value, trigger) {
    switchTheme(value, trigger, () => {
      apply(value)
      storage.set(KEY, value)
    })
  }
  const toggleTheme = (e) => setTheme(theme.value === 'dark' ? 'light' : 'dark', e?.currentTarget)
  return { theme, setTheme, toggleTheme }
}
