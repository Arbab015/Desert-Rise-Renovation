<script setup>
defineProps({
  size: {
    type: String,
    default: 'large',
  },
})
</script>

<template>
  <div class="circle-loader" :class="`circle-loader--${size}`" role="status" aria-live="polite">
    <svg class="circle-loader__svg" viewBox="0 0 100 100" aria-hidden="true" focusable="false">
      <circle class="circle-loader__track" cx="50" cy="50" r="48" />
      <circle class="circle-loader__arc" cx="50" cy="50" r="48" pathLength="100" />
    </svg>
    <div v-if="$slots.default" class="circle-loader__center">
      <slot />
    </div>
  </div>
</template>

<style scoped>
.circle-loader {
  --cl-diameter: 150px;
  --cl-stroke: 2;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  width: var(--cl-diameter);
  aspect-ratio: 1;
  flex-shrink: 0;
}
.circle-loader--small {
  --cl-diameter: clamp(18px, 2.4vw, 24px);
  --cl-stroke: 9;
}
.circle-loader--medium {
  --cl-diameter: clamp(30px, 4vw, 40px);
  --cl-stroke: 5;
}
.circle-loader__svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  fill: none;
  stroke-width: var(--cl-stroke);
  animation: cl-spin 1s linear infinite;
}
.circle-loader__track {
  stroke: #80808026;
}
.circle-loader__arc {
  stroke: var(--gold);
  stroke-linecap: round;
  stroke-dasharray: 25 75;
}
.circle-loader__center {
  position: relative;
  display: flex;
  width: max-content;
}
@keyframes cl-spin {
  to {
    transform: rotate(360deg);
  }
}
@media (prefers-reduced-motion: reduce) {
  .circle-loader__svg {
    animation-duration: 3s;
  }
}
</style>
