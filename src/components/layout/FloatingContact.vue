<script setup>
import { ref } from 'vue'
import AppIcon from '@/components/ui/AppIcon.vue'
import { PHONE_MOBILE, PHONE_MOBILE_LABEL, whatsappLink } from '@/constants/site'

const open = ref(false)
const close = () => (open.value = false)

function scrollToTop() {
  close()
  window.scrollTo({ top: 0, behavior: 'smooth' })
}
</script>

<template>
  <div class="contact-dock" :class="{ open }">
    <div class="dock-actions" :inert="!open">
      <button
        class="dock-action action-top"
        :aria-label="$t('a11y.scrollTop')"
        @click="scrollToTop"
      >
        <span class="label">{{ $t('dock.top') }}</span>
        <span class="ico"><AppIcon name="arrowUp" :size="18" /></span>
      </button>
      <a
        :href="`tel:${PHONE_MOBILE}`"
        class="dock-action action-call"
        :aria-label="$t('a11y.call')"
        @click="close"
      >
        <span class="label" dir="ltr">{{ PHONE_MOBILE_LABEL }}</span>
        <span class="ico"><AppIcon name="phone" :size="18" /></span>
      </a>
      <a
        :href="whatsappLink()"
        target="_blank"
        rel="noopener"
        class="dock-action action-wa"
        :aria-label="$t('a11y.whatsapp')"
        @click="close"
      >
        <span class="label">{{ $t('dock.whatsapp') }}</span>
        <span class="ico"><AppIcon name="whatsapp" :size="20" /></span>
      </a>
    </div>

    <button
      class="dock-toggle"
      :aria-expanded="open"
      :aria-label="$t('a11y.quickContact')"
      @click="open = !open"
    >
      <span class="plus"><AppIcon name="plus" :size="30" :stroke="2.4" /></span>
    </button>
  </div>
</template>

<style scoped>
.contact-dock {
  position: fixed;
  inset-block-end: 20px;
  inset-inline-end: 16px;
  width: 64px;
  height: 64px;
  z-index: 60;
}

/* Main toggle */
.dock-toggle {
  position: absolute;
  inset: 0;
  z-index: 3;
  display: grid;
  place-items: center;
  width: 64px;
  height: 64px;
  padding: 0;
  border: 1px solid color-mix(in srgb, var(--gold) 55%, #fff);
  border-radius: 50%;
  cursor: pointer;
  color: #111827;
  background: linear-gradient(145deg, #f3d97a, #d4a634 58%, #b8871f);
  box-shadow:
    0 0 0 0 rgba(217, 176, 74, 0),
    0 14px 30px -10px rgba(168, 131, 42, 0.55),
    inset 0 1px 0 rgba(255, 255, 255, 0.55);
  transition:
    transform 0.35s cubic-bezier(0.22, 1, 0.36, 1),
    color 0.25s ease,
    box-shadow 0.35s ease,
    filter 0.25s ease;
}
.dock-toggle::after {
  content: '';
  position: absolute;
  inset: -2px;
  border: 2px solid color-mix(in srgb, var(--gold) 70%, transparent);
  border-radius: inherit;
  pointer-events: none;
  animation: dock-ping 2.6s cubic-bezier(0.22, 1, 0.36, 1) 1.5s 3;
}
.dock-toggle[aria-expanded='true']::after {
  opacity: 0;
  animation: none;
}
.dock-toggle:hover {
  transform: translateY(-2px) scale(1.06);
  filter: saturate(1.05) brightness(1.02);
  box-shadow:
    0 0 0 6px rgba(217, 176, 74, 0.16),
    0 20px 36px -10px rgba(168, 131, 42, 0.6),
    inset 0 1px 0 rgba(255, 255, 255, 0.7);
}
.dock-toggle:active {
  transform: scale(0.96);
}
.dock-toggle:focus-visible {
  outline: 2px solid var(--gold);
  outline-offset: 4px;
}
:global([data-theme='dark'] .dock-toggle) {
  color: #14110a;
  border-color: rgba(245, 221, 145, 0.45);
  box-shadow:
    0 14px 30px -10px rgba(0, 0, 0, 0.65),
    0 0 0 1px rgba(245, 221, 145, 0.12),
    inset 0 1px 0 rgba(255, 255, 255, 0.45);
}
:global([data-theme='dark'] .dock-toggle:hover) {
  box-shadow:
    0 0 0 6px rgba(217, 176, 74, 0.18),
    0 20px 38px -10px rgba(0, 0, 0, 0.72),
    inset 0 1px 0 rgba(255, 255, 255, 0.6);
}
.plus {
  display: grid;
  place-items: center;
  transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1);
}
.dock-toggle:hover .plus {
  transform: rotate(90deg);
}
.dock-toggle[aria-expanded='true'] .plus {
  transform: rotate(45deg);
}
.dock-toggle[aria-expanded='true']:hover .plus {
  transform: rotate(135deg);
}

/* Revealed action pills */
.dock-actions {
  position: absolute;
  inset: 0;
  z-index: 1;
}
.dock-action {
  position: absolute;
  inset-inline-end: 0;
  bottom: 0;
  display: inline-flex;
  align-items: center;
  gap: 10px;
  height: 48px;
  padding-block: 0;
  padding-inline: 20px 6px;
  border: 1px solid transparent;
  border-radius: 999px;
  cursor: pointer;
  white-space: nowrap;
  color: #fff;
  font-size: 13.5px;
  font-weight: 700;
  box-shadow: 0 16px 32px -16px rgb(0 0 0 / 0.55);
  opacity: 0;
  transform: translateY(0) scale(0.4);
  transform-origin: 100% 50%;
  pointer-events: none;
  transition:
    transform 0.35s cubic-bezier(0.22, 1, 0.36, 1),
    opacity 0.25s ease,
    background-color 0.25s,
    color 0.25s,
    border-color 0.25s,
    filter 0.25s;
}
.ico {
  display: grid;
  flex: none;
  place-items: center;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: rgb(255 255 255 / 0.18);
  color: #fff;
}
.action-wa {
  --up: -200px;
  background-image: linear-gradient(120deg, #128c4b, #25d366);
}
.action-call {
  --up: -140px;
  background-image: linear-gradient(140deg, #2fb5c9, #0a5088);
}
.action-top {
  --up: -80px;
  border-color: rgb(6 38 63 / 0.15);
  background: #fff;
  color: var(--blk);
}
.action-top .ico {
  background: rgb(6 38 63 / 0.08);
  color: var(--blk);
}
.contact-dock.open .dock-action {
  opacity: 1;
  transform: translateY(var(--up)) scale(1);
  pointer-events: auto;
}
.contact-dock.open .dock-action:hover {
  transform: translateY(var(--up)) scale(1.04);
}
.dock-action:hover {
  filter: brightness(1.05);
}
.action-top:hover {
  border-color: var(--gold);
  filter: none;
}
:global([dir='rtl'] .dock-action) {
  transform-origin: 0 50%;
}

@keyframes dock-ping {
  0% {
    opacity: 0.7;
    transform: scale(1);
  }
  70%,
  100% {
    opacity: 0;
    transform: scale(1.6);
  }
}

@media (max-width: 575px) {
  .contact-dock {
    inset-block-end: 16px;
    inset-inline-end: 14px;
    width: 58px;
    height: 58px;
  }
  .dock-toggle {
    width: 58px;
    height: 58px;
  }
  .dock-action {
    height: 44px;
    font-size: 12.5px;
    padding-inline: 16px 6px;
  }
  .ico {
    width: 32px;
    height: 32px;
  }
  .action-wa {
    --up: -180px;
  }
  .action-call {
    --up: -126px;
  }
  .action-top {
    --up: -72px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .dock-toggle::after {
    animation: none;
  }
}
</style>
