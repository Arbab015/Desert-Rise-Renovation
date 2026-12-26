<script setup>
import { ref, watch, onMounted, onBeforeUnmount } from 'vue'
import { useRouter, START_LOCATION } from 'vue-router'
import { useTheme } from '@/composables/useTheme'

const router = useRouter()
const { theme } = useTheme()

const MIN_INITIAL_MS = 450
const MIN_ROUTE_MS = 250
const MAX_WAIT_MS = 4000

const visible = ref(true)

let timer = null
let watchdog = null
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

unregister.push(
  router.beforeEach((to, from) => {
    if (from === START_LOCATION || to.path === from.path) return true
    routePending = true
    start(MIN_ROUTE_MS)
    return true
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
    await Promise.all([router.isReady(), loaded(), document.fonts?.ready.catch(() => {})])
  } finally {
    finish()
  }
})

onBeforeUnmount(() => {
  clearTimeout(timer)
  clearTimeout(watchdog)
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
      <div class="pl-stage">
        <svg class="pl-ring" viewBox="0 0 100 100" aria-hidden="true">
          <circle class="pl-track" cx="50" cy="50" r="48" />
          <circle class="pl-arc" cx="50" cy="50" r="48" pathLength="100" />
        </svg>
        <img class="pl-logo" src="/favicon.png" alt="Desert Rise Renovation" width="48" height="48" decoding="async" />
      </div>
    </div>
  </Transition>
</template>

<style scoped>
.pl {
  position: fixed;
  inset: 0;
  z-index: 99999;
  display: grid;
  place-items: center;
  background: #fff;
  color: #111827;
}
.pl.is-dark {
  background: #0e1217;
  color: #fff;
}
.pl-stage {
  position: relative;
  display: grid;
  place-items: center;
  width: 140px;
  aspect-ratio: 1;
}
.pl-ring {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  fill: none;
  stroke-width: 2.5;
  animation: pl-spin 0.9s linear infinite;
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
  width: 80px;
  height: 80px;
  object-fit: contain;
}
.pl-enter-active,
.pl-leave-active {
  transition: opacity 0.25s ease;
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
@media (prefers-reduced-motion: reduce) {
  .pl-ring {
    animation-duration: 2.5s;
  }
}
</style>
