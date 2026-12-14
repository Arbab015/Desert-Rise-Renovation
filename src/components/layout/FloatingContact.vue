<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import AppIcon from '@/components/ui/AppIcon.vue'
import { chatOpen, closeChat, openChat } from '@/composables/useChat'

const showTop = ref(false)
const threshold = 360

function onScroll() {
  showTop.value = window.scrollY > threshold
}

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

function toggleChat() {
  if (chatOpen.value) closeChat()
  else openChat()
}

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
})
</script>

<template>
  <div class="contact-dock">
    <Transition name="dock-pop">
      <button
        v-if="showTop && !chatOpen"
        type="button"
        class="dock-btn is-top"
        :aria-label="$t('a11y.scrollTop')"
        @click="scrollToTop"
      >
        <span class="dock-ico"><AppIcon name="arrowUp" :size="18" /></span>
      </button>
    </Transition>

    <button
      type="button"
      class="dock-btn is-wa"
      :class="{ 'is-open': chatOpen }"
      :aria-expanded="chatOpen"
      :aria-label="chatOpen ? $t('chat.close') : $t('a11y.whatsapp')"
      @click="toggleChat"
    >
      <span v-if="!chatOpen" class="wa-badge" aria-hidden="true">1</span>
      <span class="dock-label wa-label">
        <span v-if="!chatOpen" class="label-dot" aria-hidden="true" />
        {{ chatOpen ? $t('chat.close') : $t('dock.needHelp') }}
      </span>
      <span class="dock-ico">
        <AppIcon :name="chatOpen ? 'close' : 'whatsapp'" :size="chatOpen ? 22 : 26" />
      </span>
    </button>
  </div>
</template>

<style scoped>
.contact-dock {
  position: fixed;
  inset-block-end: calc(22px + env(safe-area-inset-bottom, 0px));
  inset-inline-end: 18px;
  z-index: 60;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 10px;
}

.dock-btn {
  position: relative;
  display: grid;
  place-items: center;
  width: 56px;
  height: 56px;
  padding: 0;
  border: 0;
  border-radius: 50%;
  cursor: pointer;
  text-decoration: none;
  color: #fff;
  transition:
    transform 0.3s cubic-bezier(0.22, 1, 0.36, 1),
    box-shadow 0.3s ease,
    filter 0.25s ease;
}
.dock-btn:hover {
  transform: translateY(-3px) scale(1.05);
  filter: brightness(1.03);
}
.dock-btn:active {
  transform: scale(0.94);
}
.dock-btn:focus-visible {
  outline: 2px solid var(--gold2);
  outline-offset: 3px;
}

.dock-ico {
  position: relative;
  z-index: 2;
  display: grid;
  place-items: center;
}

.is-wa {
  background: linear-gradient(145deg, #25d366, #128c4b);
  box-shadow:
    0 14px 30px -10px rgba(18, 140, 75, 0.65),
    inset 0 1px 0 rgba(255, 255, 255, 0.4);
}
.is-wa:hover {
  box-shadow:
    0 18px 36px -10px rgba(18, 140, 75, 0.75),
    inset 0 1px 0 rgba(255, 255, 255, 0.45);
}
.is-wa::before,
.is-wa::after {
  content: '';
  position: absolute;
  border: 2px solid rgba(37, 211, 102, 0.55);
  border-radius: inherit;
  pointer-events: none;
  animation: dock-ping 2.8s cubic-bezier(0.22, 1, 0.36, 1) 1s infinite;
}
.is-wa::before {
  inset: -3px;
}
.is-wa::after {
  inset: -7px;
  border-color: rgba(37, 211, 102, 0.3);
  animation-delay: 1.7s;
}
.is-wa.is-open::before,
.is-wa.is-open::after {
  animation: none;
  opacity: 0;
}

.wa-badge {
  position: absolute;
  top: -3px;
  inset-inline-end: -3px;
  z-index: 2;
  display: grid;
  place-items: center;
  width: 18px;
  height: 18px;
  border: 2px solid #fff;
  border-radius: 50%;
  background: #e53935;
  color: #fff;
  font-size: 9px;
  font-weight: 900;
  line-height: 1;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.3);
  animation: badge-pulse 2s ease-in-out infinite;
}

.is-top {
  width: 52px;
  height: 52px;
  color: var(--blk);
  background: #fff;
  border: 1px solid color-mix(in srgb, var(--gold) 55%, #fff);
  box-shadow: 0 14px 28px -12px rgba(0, 0, 0, 0.45);
}
.is-top:hover {
  border-color: var(--gold);
}

.dock-label {
  position: absolute;
  inset-inline-end: calc(100% + 12px);
  top: 50%;
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 7px 13px;
  border-radius: 999px;
  background: #fff;
  color: #0b1324;
  font-size: 12.5px;
  font-weight: 700;
  letter-spacing: 0.01em;
  white-space: nowrap;
  border: 1px solid rgba(0, 0, 0, 0.06);
  box-shadow: 0 10px 24px -10px rgba(0, 0, 0, 0.4);
  transform: translateY(-50%);
  pointer-events: none;
}
.wa-label {
  animation: label-bob 2.6s ease-in-out infinite;
}
.label-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #25d366;
  box-shadow: 0 0 0 3px rgba(37, 211, 102, 0.18);
}

.dock-pop-enter-active,
.dock-pop-leave-active {
  transition:
    opacity 0.22s ease,
    transform 0.3s cubic-bezier(0.22, 1, 0.36, 1);
}
.dock-pop-enter-from,
.dock-pop-leave-to {
  opacity: 0;
  transform: translateY(12px) scale(0.82);
}

@keyframes dock-ping {
  0% {
    opacity: 0.7;
    transform: scale(1);
  }
  70%,
  100% {
    opacity: 0;
    transform: scale(1.45);
  }
}

@keyframes label-bob {
  0%,
  100% {
    transform: translateY(-50%);
  }
  50% {
    transform: translateY(calc(-50% - 4px));
  }
}

@keyframes badge-pulse {
  0%,
  100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.12);
  }
}

@media (max-width: 640px) {
  .contact-dock {
    inset-block-end: calc(16px + env(safe-area-inset-bottom, 0px));
    inset-inline-end: 14px;
    gap: 8px;
  }
  .dock-btn {
    width: 52px;
    height: 52px;
  }
  .dock-label {
    display: none;
  }
}

@media (prefers-reduced-motion: reduce) {
  .is-wa::before,
  .is-wa::after,
  .wa-label,
  .wa-badge {
    animation: none;
  }
  .dock-pop-enter-active,
  .dock-pop-leave-active {
    transition: opacity 0.2s ease;
  }
}
</style>
