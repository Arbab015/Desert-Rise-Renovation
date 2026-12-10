<script setup>
import { ref, onMounted, onBeforeUnmount, watch, nextTick } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import AppIcon from '@/components/ui/AppIcon.vue'
import DropdownMenu from '@/components/ui/DropdownMenu.vue'
import { useTheme } from '@/composables/useTheme'
import { setLocale } from '@/i18n'
import { services } from '@/data/services'
import logo from '@/assets/images/logo.png'
import logoLight from '@/assets/images/logo-light.png'

const { locale } = useI18n()
const route = useRoute()
const { theme, toggleTheme } = useTheme()
const menuOpen = ref(false)
const scrolled = ref(false)
const activeId = ref('home')
// Changing this key re-creates the dropdowns, so they always start closed
const dropdownKey = ref(0)
let activeTimer

const languages = [
  { code: 'en', label: 'English' },
  { code: 'ar', label: 'العربية' },
]
const before = [
  ['home', '#home'],
  ['about', '#about'],
]
const after = [
  ['team', '#team'],
  ['process', '#process'],
  ['contact', '#contact'],
]
const sectionIds = ['home', 'about', 'services', 'team', 'process', 'clients', 'reviews', 'contact']

function updateActive() {
  scrolled.value = window.scrollY > 10
  if (route.name === 'service-detail') {
    activeId.value = 'services'
    return
  }
  if (route.path !== '/') {
    activeId.value = ''
    return
  }
  const offset = 130
  let current = 'home'
  for (const id of sectionIds) {
    const el = document.getElementById(id)
    if (!el) continue
    if (el.getBoundingClientRect().top <= offset) current = id
  }
  activeId.value = current
}

function closeMenus() {
  menuOpen.value = false
  document.activeElement?.blur()
  dropdownKey.value++
}

const onKeydown = (e) => {
  if (e.key === 'Escape') closeMenus()
}

onMounted(() => {
  updateActive()
  window.addEventListener('scroll', updateActive, { passive: true })
  window.addEventListener('keydown', onKeydown)
})
onBeforeUnmount(() => {
  clearTimeout(activeTimer)
  window.removeEventListener('scroll', updateActive)
  window.removeEventListener('keydown', onKeydown)
})

// Close everything whenever the page, hash or query changes
watch(
  () => route.fullPath,
  () => {
    closeMenus()
    clearTimeout(activeTimer)
    nextTick(() => {
      activeTimer = setTimeout(updateActive, 60)
    })
  },
)

const isActive = (hash) => activeId.value === hash.replace('#', '')
const pickService = (close) => {
  close()
  closeMenus()
}
const pickLanguage = (code, close) => {
  setLocale(code)
  close()
}
</script>

<template>
  <header class="sticky top-0 z-50 border-b border-line bg-surface/95 backdrop-blur-md transition-shadow duration-300"
    :class="{ 'shadow-soft': scrolled }">
    <div class="container-x flex h-[72px] items-center gap-4">
      <RouterLink :to="{ path: '/', hash: '#home' }" class="flex items-center gap-2.5" @click="closeMenus">
        <img :src="theme === 'dark' ? logoLight : logo" alt="DRR logo" class="brand-logo" />
      </RouterLink>

      <nav
        class="flex items-center gap-1 lg:mx-auto max-lg:fixed max-lg:inset-x-0 max-lg:top-[72px] max-lg:max-h-[calc(100vh-72px)] max-lg:flex-col max-lg:items-stretch max-lg:overflow-auto max-lg:border-b max-lg:border-line max-lg:bg-surface max-lg:p-5"
        :class="{ 'max-lg:hidden': !menuOpen }" aria-label="Primary">
        <RouterLink v-for="[key, hash] in before" :key="key" :to="{ path: '/', hash }" class="nav-link"
          :class="{ active: isActive(hash) }" @click="closeMenus">{{ $t(`nav.${key}`) }}</RouterLink>

        <DropdownMenu :key="`services-${dropdownKey}`" max-height="320px">
          <template #trigger="{ open, toggle }">
            <button class="nav-link flex w-full items-center justify-between gap-1.5"
              :class="{ active: isActive('#services') }" :aria-expanded="open" aria-haspopup="true"
              @click.stop="toggle">
              {{ $t('nav.services') }}
              <AppIcon name="chevron" :size="14" class="transition-transform duration-300"
                :class="{ 'rotate-180': open }" />
            </button>
          </template>
          <template #default="{ close }">
            <RouterLink v-for="s in services" :key="s.id" :to="`/services/${s.id}`" class="dd-item"
              @click="pickService(close)">
              {{ $t(`services.items.${s.id}.name`) }}
            </RouterLink>
          </template>
        </DropdownMenu>

        <RouterLink v-for="[key, hash] in after" :key="key" :to="{ path: '/', hash }" class="nav-link"
          :class="{ active: isActive(hash) }" @click="closeMenus">{{ $t(`nav.${key}`) }}</RouterLink>
      </nav>

      <div class="ms-auto flex items-center gap-2 lg:ms-0">
        <DropdownMenu :key="`lang-${dropdownKey}`" align="end">
          <template #trigger="{ toggle }">
            <button class="icon-btn compact-btn gap-1 font-semibold" :aria-label="$t('nav.language')"
              @click.stop="toggle">
              <AppIcon name="globe" :size="14" /> {{ locale.toUpperCase() }}
            </button>
          </template>
          <template #default="{ close }">
            <button v-for="l in languages" :key="l.code" class="dd-item w-full text-start"
              :class="{ 'font-semibold text-gold-dark': locale === l.code }" @click="pickLanguage(l.code, close)">
              {{ l.label }}
            </button>
          </template>
        </DropdownMenu>

        <button class="icon-btn compact-btn" :aria-label="$t('nav.theme')" @click="toggleTheme">
          <AppIcon :name="theme === 'dark' ? 'sun' : 'moon'" :size="16" />
        </button>
        <RouterLink :to="{ path: '/', hash: '#contact' }" class="btn btn-gold header-cta max-sm:hidden"
          @click="closeMenus">{{
            $t('nav.talk') }}</RouterLink>
        <button class="icon-btn mobile-toggle lg:hidden" :aria-label="$t('nav.menu')" :aria-expanded="menuOpen"
          @click.stop="menuOpen = !menuOpen">
          <AppIcon :name="menuOpen ? 'close' : 'menu'" :size="20" />
        </button>
      </div>
    </div>
  </header>
</template>

<style scoped>
header {
  --nav-accent: #ffb703;
}

.brand-logo {
  display: block;
  width: auto;
  height: 42px;
  max-width: min(320px, 56vw);
  object-fit: contain;
}

:global([data-theme='dark'] header) {
  --nav-accent: var(--gold2);
}

.nav-link {
  position: relative;
  padding: 10px 12px;
  font-family: Roboto, 'Cairo', system-ui, sans-serif;
  font-size: 17px;
  font-weight: 500;
  color: var(--ink);
  background: none;
  border: 0;
  cursor: pointer;
  transition: color 0.25s;
}

.nav-link:hover,
.nav-link.active,
.nav-link:focus-visible {
  color: var(--nav-accent);
}

.nav-link::after {
  content: '';
  position: absolute;
  inset-inline: 12px;
  bottom: 4px;
  height: 2px;
  background: var(--nav-accent);
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.3s;
}

[dir='rtl'] .nav-link::after {
  transform-origin: right;
}

.nav-link:hover::after,
.nav-link.active::after,
.nav-link:focus-visible::after {
  transform: scaleX(1);
}

.icon-btn {
  display: inline-flex;
  height: 40px;
  min-width: 40px;
  align-items: center;
  justify-content: center;
  border: 1px solid var(--line);
  border-radius: 999px;
  background: var(--sf);
  color: var(--ink);
  cursor: pointer;
  transition: 0.25s;
}

.icon-btn:hover {
  border-color: var(--nav-accent);
  color: var(--nav-accent);
  transform: translateY(-2px);
}

.compact-btn {
  height: 32px;
  min-width: 32px;
  padding-inline: 10px;
  font-size: 12px;
}

.btn.btn-gold.header-cta {
  border-radius: 999px;
  padding: 10px 20px;
  background: var(--nav-accent);
  background-image: none;
  box-shadow: none;
  font-family: Roboto, 'Cairo', system-ui, sans-serif;
  font-size: 12px;
  font-weight: 600;
}

.btn.btn-gold.header-cta:hover {
  background: var(--blk);
  color: #fff;
  transform: none;
  box-shadow: none;
}

.mobile-toggle {
  display: none;
  background: var(--nav-accent);
  border-color: var(--nav-accent);
  color: #fff;
}

.mobile-toggle:hover {
  background: var(--blk);
  border-color: var(--blk);
  color: #fff;
  transform: none;
}

@media (max-width: 1023px) {
  .mobile-toggle {
    display: inline-flex;
  }
}

@media (max-width: 575px) {
  .brand-logo {
    height: 50px;
    max-width: 62vw;
  }
}

.dd-item {
  display: block;
  width: 100%;
  padding: 8px 12px;
  border-radius: 0;
  background: none;
  border: 0;
  color: var(--ink);
  font-family: Roboto, 'Cairo', system-ui, sans-serif;
  font-size: 15px;
  font-weight: 500;
  text-align: start;
  text-decoration: none;
  cursor: pointer;
  transition:
    color 0.2s,
    background 0.2s;
}

.dd-item:hover,
.dd-item:focus-visible {
  background: transparent;
  color: var(--nav-accent);
}
</style>