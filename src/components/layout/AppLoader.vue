<script setup>
import { ref, onMounted } from 'vue'
import logoLight from '@/assets/images/logo-light.webp'

const visible = ref(true)
const leaving = ref(false)

onMounted(async () => {
  const loaded =
    document.readyState === 'complete'
      ? Promise.resolve()
      : new Promise((r) => addEventListener('load', r, { once: true }))
  await Promise.all([loaded, new Promise((r) => setTimeout(r, 1600))])
  leaving.value = true
  setTimeout(() => (visible.value = false), 950)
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
    <img :src="logoLight" alt="DRR" class="logo" />
    <i class="bar" />
  </div>
</template>

<style scoped>
.loader {
  position: fixed;
  inset: 0;
  z-index: 100;
  display: grid;
  place-content: center;
  justify-items: center;
  padding: 24px;
  gap: clamp(14px, 3vw, 24px);
  background: var(--blk3);
  color: var(--gold2);
  transition: transform 0.9s cubic-bezier(0.7, 0, 0.2, 1);
}
.loader.is-leaving {
  transform: translateY(-100%);
}
.logo {
  display: block;
  width: min(320px, 72vw);
  max-width: 100%;
  height: auto;
  max-height: 30vh;
  object-fit: contain;
  animation: breathe 1.6s ease-in-out infinite;
}
.bar {
  display: block;
  width: min(200px, 56vw);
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
@media (max-width: 420px) {
  .loader {
    padding: 18px;
  }
  .logo {
    width: min(230px, 70vw);
  }
  .bar {
    width: min(170px, 52vw);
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
