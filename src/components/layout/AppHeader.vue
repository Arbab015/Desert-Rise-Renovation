<script setup>
import { ref, computed, onMounted, onBeforeUnmount, watch } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import AppIcon from '@/components/ui/AppIcon.vue'
import DropdownMenu from '@/components/ui/DropdownMenu.vue'
import { useTheme } from '@/composables/useTheme'
import { setLocale } from '@/i18n'
import { services } from '@/data/services'
import logo from '@/assets/images/logo.webp'
import logoLight from '@/assets/images/logo-light.webp'

const { locale } = useI18n()
const route = useRoute()
const { theme, toggleTheme } = useTheme()
const menuOpen = ref(false)
const scrolled = ref(false)

// Changing this key re-creates the dropdowns, so they always start closed.
const dropdownKey = ref(0)

const languageOptions = [
  { code: 'en', label: 'English' },
  { code: 'ar', label: 'العربية' },
]

const leadingNavigationLinks = [
  { key: 'home', path: '/' },
  { key: 'about', path: '/about' },
]

const trailingNavigationLinks = [{ key: 'team', path: '/team' }]

const servicesActive = computed(() => route.name === 'service-detail')
const testimonialsActive = computed(() => route.path.startsWith('/testimonials'))
const isActive = (path) => (path === '/' ? route.path === '/' : route.path === path)

function onScroll() {
  scrolled.value = window.scrollY > 10
}

function closeMenus() {
  menuOpen.value = false
  document.activeElement?.blur()
  dropdownKey.value++
}

const onKeydown = (keyboardEvent) => {
  if (keyboardEvent.key === 'Escape') {
    closeMenus()
  }
}

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('keydown', onKeydown)
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('keydown', onKeydown)
})

// Close everything whenever the page, hash or query changes.
watch(
  () => route.fullPath,
  () => closeMenus(),
)

const pickItem = (close) => {
  close()
  menuOpen.value = false
}

const pickLanguage = (languageCode, close) => {
  setLocale(languageCode)
  close()
  menuOpen.value = false
}
</script>

<template>
  <header
    class="sticky top-0 z-50 border-b border-line bg-surface/95 backdrop-blur-md transition-shadow duration-300"
    :class="{ 'shadow-soft': scrolled }"
  >
    <div
      class="container-x flex h-[72px] items-center gap-4 max-lg:justify-between lg:grid lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]"
    >
      <RouterLink to="/" class="flex items-center gap-2.5 justify-self-start" @click="closeMenus">
        <img :src="theme === 'dark' ? logoLight : logo" alt="DRR logo" class="brand-logo" />
      </RouterLink>

      <nav
        class="flex items-center gap-1.5 lg:justify-self-center max-lg:fixed max-lg:inset-x-0 max-lg:top-[72px] max-lg:max-h-[calc(100vh-72px)] max-lg:flex-col max-lg:items-stretch max-lg:overflow-auto max-lg:border-b max-lg:border-line max-lg:bg-surface max-lg:p-5"
        :class="{ 'max-lg:hidden': !menuOpen }"
        aria-label="Primary"
      >
        <RouterLink
          v-for="navigationLink in leadingNavigationLinks"
          :key="navigationLink.key"
          :to="navigationLink.path"
          class="nav-link"
          :class="{ active: isActive(navigationLink.path) }"
          @click="closeMenus"
        >
          {{ $t(`nav.${navigationLink.key}`) }}
        </RouterLink>

        <DropdownMenu :key="`services-${dropdownKey}`" max-height="320px">
          <template #trigger="{ open, toggle }">
            <button
              type="button"
              class="nav-link flex w-full items-center justify-between gap-1.5"
              :class="{ active: servicesActive }"
              :aria-expanded="open"
              aria-haspopup="true"
              @click.stop="toggle"
            >
              {{ $t('nav.services') }}
              <AppIcon
                name="chevron"
                :size="14"
                class="transition-transform duration-300"
                :class="{ 'rotate-180': open }"
              />
            </button>
          </template>

          <template #default="{ close }">
            <RouterLink
              v-for="service in services"
              :key="service.id"
              :to="`/services/${service.id}`"
              class="dd-item"
              :class="{
                active: route.name === 'service-detail' && route.params.id === service.id,
              }"
              @click="pickItem(close)"
            >
              {{ $t(`services.items.${service.id}.name`) }}
            </RouterLink>
          </template>
        </DropdownMenu>

        <RouterLink
          v-for="navigationLink in trailingNavigationLinks"
          :key="navigationLink.key"
          :to="navigationLink.path"
          class="nav-link"
          :class="{ active: isActive(navigationLink.path) }"
          @click="closeMenus"
        >
          {{ $t(`nav.${navigationLink.key}`) }}
        </RouterLink>

        <RouterLink
          to="/testimonials"
          class="nav-link"
          :class="{ active: testimonialsActive }"
          @click="closeMenus"
        >
          {{ $t('nav.testimonials') }}
        </RouterLink>

        <RouterLink
          to="/contact"
          class="nav-link"
          :class="{ active: isActive('/contact') }"
          @click="closeMenus"
        >
          {{ $t('nav.contact') }}
        </RouterLink>
      </nav>

      <div class="ms-auto flex items-center gap-2 lg:ms-0 lg:justify-self-end">
        <DropdownMenu :key="`lang-${dropdownKey}`" align="end">
          <template #trigger="{ toggle }">
            <button
              type="button"
              class="icon-btn compact-btn gap-1 font-semibold"
              :aria-label="$t('nav.language')"
              @click.stop="toggle"
            >
              <AppIcon name="globe" :size="14" />
              {{ locale.toUpperCase() }}
            </button>
          </template>

          <template #default="{ close }">
            <button
              type="button"
              v-for="language in languageOptions"
              :key="language.code"
              class="dd-item dd-lang"
              :class="{ active: locale === language.code }"
              @click="pickLanguage(language.code, close)"
            >
              <span>{{ language.label }}</span>
              <AppIcon v-if="locale === language.code" name="check" :size="14" />
            </button>
          </template>
        </DropdownMenu>

        <button type="button" class="icon-btn compact-btn" :aria-label="$t('nav.theme')" @click="toggleTheme">
          <AppIcon :name="theme === 'dark' ? 'sun' : 'moon'" :size="16" />
        </button>

        <RouterLink to="/contact" class="btn btn-gold header-cta max-sm:hidden" @click="closeMenus">
          {{ $t('nav.talk') }}
        </RouterLink>

        <button
          type="button"
          class="icon-btn mobile-toggle lg:hidden"
          :aria-label="$t('nav.menu')"
          :aria-expanded="menuOpen"
          @click.stop="menuOpen = !menuOpen"
        >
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
  font-family: 'Cairo', system-ui, sans-serif;
  font-size: 17px;
  font-weight: 500;
  color: var(--ink);
  background: none;
  border: 0;
  cursor: pointer;
  white-space: nowrap;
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
  font-family: 'Cairo', system-ui, sans-serif;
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

@media (min-width: 1024px) and (max-width: 1200px) {
  .nav-link {
    padding: 10px 8px;
    font-size: 15px;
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
  font-family: 'Cairo', system-ui, sans-serif;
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

.dd-lang {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

.dd-item.active {
  color: var(--nav-accent);
  font-weight: 700;
  background: color-mix(in srgb, var(--nav-accent) 14%, transparent);
}
</style>
