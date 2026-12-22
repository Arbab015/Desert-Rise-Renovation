<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import logoLight from '@/assets/images/logo-light.webp'

const visible = ref(true)
const leaving = ref(false)

const MIN_VISIBLE_MS = 1600
const MAX_WAIT_MS = 8000
const EXIT_MS = 950

let timers = []
let loadListener = null

function wait(ms) {
  return new Promise((resolve) => {
    const id = setTimeout(resolve, ms)
    timers.push(id)
  })
}

onMounted(async () => {
  const started = performance.now()

  const loaded =
    document.readyState === 'complete'
      ? Promise.resolve()
      : new Promise((resolve) => {
          loadListener = () => resolve()
          window.addEventListener('load', loadListener, { once: true })
        })

  await Promise.race([loaded, wait(MAX_WAIT_MS)])

  const remaining = MIN_VISIBLE_MS - (performance.now() - started)
  if (remaining > 0) await wait(remaining)

  leaving.value = true
  await wait(EXIT_MS)
  visible.value = false
})

onBeforeUnmount(() => {
  timers.forEach(clearTimeout)
  timers = []
  if (loadListener) window.removeEventListener('load', loadListener)
})
</script>

<template>
  <div
    v-if="visible"
    class="loader"
    :class="{ 'is-leaving': leaving }"
    role="status"
    aria-live="polite"
  >
    <img
      :src="logoLight"
      alt="Desert Rise Renovation"
      class="logo"
      decoding="async"
      fetchpriority="high"
    />
    <i class="bar" />
  </div>
</template>

<style scoped>
.loader {
  --loader-width: min(280px, 72vw);
  position: fixed;
  inset: 0;
  z-index: 100;
  display: grid;
  place-content: center;
  justify-items: center;
  padding: 24px;
  gap: 18px;
  background: var(--blk3);
  color: var(--gold2);
  transition: transform 0.9s cubic-bezier(0.7, 0, 0.2, 1);
}
.loader.is-leaving {
  transform: translateY(-100%);
}
.logo {
  display: block;
  width: var(--loader-width);
  max-width: 100%;
  height: auto;
  object-fit: contain;
  animation: breathe 1.6s ease-in-out infinite;
}
.bar {
  display: block;
  width: var(--loader-width);
  max-width: 100%;
  height: 3px;
  overflow: hidden;
  border-radius: 3px;
  background: rgb(255 255 255 / 0.12);
}
.bar::after {
  content: '';
  display: block;
  height: 100%;
  background: linear-gradient(90deg, var(--goldd), var(--gold2));
  animation: fill 1.5s ease-out forwards;
}
@media (max-width: 480px) {
  .loader {
    --loader-width: min(220px, 70vw);
    gap: 14px;
    padding: 18px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .loader {
    transition: none;
  }
  .logo,
  .bar::after {
    animation: none;
  }
}
@keyframes breathe {
  50% {
    transform: scale(1.05);
  }
}
@keyframes fill {
  from {
    width: 0;
  }
  to {
    width: 100%;
  }
}
</style>
