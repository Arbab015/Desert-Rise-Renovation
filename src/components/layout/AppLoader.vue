<script setup>
import { ref, onMounted } from 'vue'
import logoLight from '@/assets/images/logo-light.png'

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
    <p>{{ $t('loader.welcome') }}</p>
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
  gap: 22px;
  background: var(--blk3);
  color: var(--gold2);
  transition: transform 0.9s cubic-bezier(0.7, 0, 0.2, 1);
}
.loader.is-leaving {
  transform: translateY(-100%);
}
.logo {
  width: 320px;
  max-width: 82vw;
  animation: breathe 1.6s ease-in-out infinite;
}
.bar {
  display: block;
  width: 200px;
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
p {
  width: 320px;
  max-width: 82vw;
  margin: 0;
  font-size: clamp(11px, 2.6vw, 13px);
  letter-spacing: 0.16em;
  text-transform: uppercase;
  text-align: center;
  line-height: 1.7;
  text-wrap: balance;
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
