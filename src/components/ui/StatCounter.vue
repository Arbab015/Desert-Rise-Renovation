<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'

const props = defineProps({
  value: { type: String, required: true },
  duration: { type: Number, default: 1600 },
})

const el = ref(null)
let observer
let frame

const parsed = computed(() => {
  const match = String(props.value).match(/^(\d+)(.*)$/)
  return match ? { num: Number(match[1]), suffix: match[2] } : { num: null, suffix: props.value }
})

const display = ref(0)
const out = computed(() =>
  parsed.value.num === null ? parsed.value.suffix : `${display.value}${parsed.value.suffix}`,
)

function animate() {
  if (parsed.value.num === null) return
  const target = parsed.value.num
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    display.value = target
    return
  }
  const start = performance.now()
  const tick = (now) => {
    const p = Math.min((now - start) / props.duration, 1)
    const eased = 1 - Math.pow(1 - p, 3)
    display.value = Math.round(target * eased)
    if (p < 1) frame = requestAnimationFrame(tick)
    else display.value = target
  }
  frame = requestAnimationFrame(tick)
}

onMounted(() => {
  if (parsed.value.num === null) return
  observer = new IntersectionObserver(
    ([entry]) => {
      if (entry && entry.isIntersecting) {
        animate()
        observer.disconnect()
      }
    },
    { threshold: 0.4 },
  )
  if (el.value) observer.observe(el.value)
})

onBeforeUnmount(() => {
  observer?.disconnect()
  if (frame) cancelAnimationFrame(frame)
})
</script>

<template>
  <span ref="el">{{ out }}</span>
</template>
