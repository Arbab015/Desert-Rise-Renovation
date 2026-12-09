<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'

const props = defineProps({
  align: { type: String, default: 'start' },
  maxHeight: { type: String, default: '' },
})
const open = ref(false)
const root = ref(null)
const close = () => {
  open.value = false
}
const onDocClick = (e) => {
  if (root.value && !root.value.contains(e.target)) close()
}
onMounted(() => document.addEventListener('click', onDocClick))
onBeforeUnmount(() => document.removeEventListener('click', onDocClick))
</script>

<template>
  <div ref="root" class="dd group relative" :class="{ 'is-open': open }" @keydown.esc="close">
    <slot name="trigger" :open="open" :toggle="() => (open = !open)" />
    <div
      class="dd-menu"
      :class="[align === 'end' ? 'dd-end' : 'dd-start', { 'dd-scroll': props.maxHeight }]"
      :style="props.maxHeight ? { '--dd-max-height': props.maxHeight } : null"
    >
      <slot :close="close" />
    </div>
  </div>
</template>

<style scoped>
.dd-menu {
  position: absolute;
  top: 100%;
  min-width: 250px;
  padding: 6px 0;
  z-index: 60;
  background: var(--sf);
  border: 1px solid var(--line);
  border-radius: 10px;
  box-shadow: 0 20px 40px -22px var(--sh);
  opacity: 0;
  visibility: hidden;
  transform: translateY(8px);
  transition:
    opacity 0.28s,
    transform 0.28s,
    visibility 0.28s;
}
.dd-scroll {
  max-height: var(--dd-max-height);
  overflow-y: auto;
  overscroll-behavior: contain;
  scrollbar-width: thin;
  scrollbar-color: var(--gold) transparent;
}
.dd-scroll::-webkit-scrollbar {
  width: 6px;
}
.dd-scroll::-webkit-scrollbar-track {
  background: transparent;
}
.dd-scroll::-webkit-scrollbar-thumb {
  border-radius: 999px;
  background: var(--gold);
}
.dd-start {
  inset-inline-start: 0;
}
.dd-end {
  inset-inline-end: 0;
  min-width: 160px;
}
@media (hover: hover) and (min-width: 1024px) {
  .dd:hover .dd-menu {
    opacity: 1;
    visibility: visible;
    transform: none;
  }
}
.dd.is-open .dd-menu,
.dd:focus-within .dd-menu {
  opacity: 1;
  visibility: visible;
  transform: none;
}
@media (max-width: 1023px) {
  .dd:has(.dd-end) {
    min-width: 0;
  }
  .dd-end {
    position: absolute;
    top: calc(100% + 8px);
    inset-inline-end: 0;
    display: block;
    min-width: 160px;
    max-width: calc(100vw - 32px);
    opacity: 0;
    visibility: hidden;
    transform: translateY(8px);
    box-shadow: 0 20px 40px -22px var(--sh);
    border: 1px solid var(--line);
    border-radius: 10px;
    padding: 6px 0;
    background: var(--sf);
  }
  .dd.is-open .dd-end,
  .dd:focus-within .dd-end {
    opacity: 1;
    visibility: visible;
    transform: none;
  }
  .dd-menu:not(.dd-end) {
    position: static;
    display: none;
    opacity: 1;
    visibility: visible;
    transform: none;
    box-shadow: none;
    border: 0;
    border-radius: 0;
    padding: 0 0 0 8px;
    background: transparent;
  }
  .dd-scroll {
    max-height: none;
    overflow: visible;
  }
  .dd.is-open .dd-menu:not(.dd-end) {
    display: block;
  }
  .dd:focus-within .dd-menu:not(.dd-end) {
    display: block;
  }
}
</style>
