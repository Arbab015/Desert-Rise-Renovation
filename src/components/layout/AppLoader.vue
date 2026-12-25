<script setup>
import { ref, watch, onMounted, onBeforeUnmount } from 'vue'
import { useRouter, START_LOCATION } from 'vue-router'
import { useTheme } from '@/composables/useTheme'

const router = useRouter()
const { theme } = useTheme()

const MIN_INITIAL_MS = 900
const MIN_ROUTE_MS = 400
const MAX_WAIT_MS = 6000

const visible = ref(true)
const stageEl = ref(null)
const logoEl = ref(null)

let timer = null
let watchdog = null
let observer = null
let startedAt = 0
let minVisible = MIN_INITIAL_MS
let routePending = false
const unregister = []

function setLoading(state) {
  document.documentElement.classList.toggle('is-loading', state)
}

function start(duration) {
  clearTimeout(timer)
  clearTimeout(watchdog)
  minVisible = duration
  startedAt = Date.now()
  visible.value = true
  setLoading(true)
  watchdog = setTimeout(hide, MAX_WAIT_MS)
}

function hide() {
  clearTimeout(timer)
  clearTimeout(watchdog)
  visible.value = false
  setLoading(false)
}

function finish() {
  if (!visible.value) return
  clearTimeout(timer)
  timer = setTimeout(hide, Math.max(0, minVisible - (Date.now() - startedAt)))
}

function fitLogo() {
  const stage = stageEl.value
  const logo = logoEl.value
  if (!stage || !logo || !logo.offsetWidth || !logo.offsetHeight) return
  const size = stage.clientWidth
  const scale = Math.min(3, (size * 0.68) / logo.offsetWidth, (size * 0.56) / logo.offsetHeight)
  logo.style.transform = `scale(${scale})`
}

watch(
  stageEl,
  (element) => {
    observer?.disconnect()
    if (element) {
      observer = new ResizeObserver(fitLogo)
      observer.observe(element)
    }
  },
  { flush: 'post' },
)

unregister.push(
  router.beforeEach((to, from) => {
    if (from === START_LOCATION || to.path === from.path) return true
    routePending = true
    start(MIN_ROUTE_MS)
    return new Promise((resolve) => setTimeout(() => resolve(true), 220))
  }),
  router.afterEach(() => {
    if (routePending) {
      routePending = false
      finish()
    }
  }),
  router.onError(hide),
)

onMounted(async () => {
  start(MIN_INITIAL_MS)
  const loaded = () =>
    new Promise((resolve) => {
      if (document.readyState === 'complete') resolve()
      else window.addEventListener('load', resolve, { once: true })
    })
  try {
    await Promise.all([router.isReady(), loaded(), document.fonts?.ready])
  } finally {
    finish()
  }
})

onBeforeUnmount(() => {
  clearTimeout(timer)
  clearTimeout(watchdog)
  observer?.disconnect()
  unregister.forEach((stop) => stop())
  setLoading(false)
})
</script>

<template>
  <Transition name="pl">
    <div
      v-if="visible"
      class="pl"
      :class="{ 'is-dark': theme === 'dark' }"
      role="status"
      aria-label="Loading"
    >
      <div ref="stageEl" class="pl-stage">
        <svg class="pl-ring" viewBox="0 0 100 100" aria-hidden="true">
          <circle class="pl-track" cx="50" cy="50" r="48" />
          <circle class="pl-arc" cx="50" cy="50" r="48" pathLength="100" />
        </svg>
        <div ref="logoEl" class="pl-logo">
          <img src="/favicon.png" alt="Desert Rise Renovation" decoding="async" fetchpriority="high" />
        </div>
      </div>
    </div>
  </Transition>
</template>

<style scoped>
.pl {
  position: fixed;
  inset: 0;
  z-index: 99999;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #fff;
  color: #111827;
}
.pl.is-dark {
  background: #0e1217;
  color: #fff;
}
.pl-stage {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 150px;
  aspect-ratio: 1;
}
.pl-ring {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  fill: none;
  stroke-width: 2;
  animation: pl-spin 1s linear infinite;
}
.pl-track {
  stroke: #80808026;
}
.pl-arc {
  stroke: var(--gold);
  stroke-linecap: round;
  stroke-dasharray: 25 75;
}
.pl-logo {
  flex: none;
  display: flex;
  width: max-content;
  transform-origin: center;
}
.pl-logo img {
  display: block;
  width: 120px;
  height: auto;
  object-fit: contain;
}
.pl-enter-active {
  transition: opacity 0.2s ease;
}
.pl-leave-active {
  transition: opacity 0.4s ease;
}
.pl-enter-from,
.pl-leave-to {
  opacity: 0;
}
@keyframes pl-spin {
  to {
    transform: rotate(360deg);
  }
}
:global(html.is-loading) {
  overflow: hidden;
}
:global(html.is-loading .enter) {
  animation-play-state: paused !important;
}
@media (max-width: 480px) {
  .pl-stage {
    width: 124px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .pl-ring {
    animation-duration: 3s;
  }
}
</style>
