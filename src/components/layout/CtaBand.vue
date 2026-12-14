<script setup>
import { RouterLink } from 'vue-router'
import AppIcon from '@/components/ui/AppIcon.vue'

defineProps({
  title: { type: String, required: true },
  text: { type: String, default: '' },
  buttonLabel: { type: String, default: '' },
  to: { type: String, default: '/contact' },
  secondaryLabel: { type: String, default: '' },
  secondaryTo: { type: String, default: '' },
})
</script>

<template>
  <section class="cta-section">
    <div class="container-x">
      <div v-reveal class="cta-card">
        <div class="cta-glow" aria-hidden="true" />
        <div class="cta-copy">
          <span class="cta-eyebrow">{{ $t('pages.ctaEyebrow') }}</span>
          <h2 class="cta-title">{{ title }}</h2>
          <p v-if="text" class="cta-text">{{ text }}</p>
        </div>
        <div class="cta-actions">
          <RouterLink v-if="buttonLabel" :to="to" class="btn btn-gold cta-btn">
            {{ buttonLabel }}
            <AppIcon name="arrowUpRight" :size="17" />
          </RouterLink>
          <RouterLink
            v-if="secondaryLabel"
            :to="secondaryTo || '/services'"
            class="btn cta-btn cta-btn-ghost"
          >
            {{ secondaryLabel }}
          </RouterLink>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.cta-section {
  padding-block: 0 clamp(56px, 7vw, 90px);
}
.cta-card {
  position: relative;
  overflow: hidden;
  display: grid;
  grid-template-columns: minmax(0, 1.5fr) auto;
  align-items: center;
  gap: 28px;
  padding: clamp(30px, 4.5vw, 52px) clamp(26px, 4vw, 56px);
  border-radius: 28px;
  border: 1px solid color-mix(in srgb, var(--gold) 38%, transparent);
  background:
    radial-gradient(ellipse 60% 120% at 100% 0%, rgb(217 176 74 / 0.24), transparent 60%),
    linear-gradient(135deg, #0a1428 0%, var(--blk2) 55%, var(--blk) 100%);
  box-shadow: 0 36px 70px -40px rgb(0 0 0 / 0.6);
  color: #f3eedd;
  isolation: isolate;
}
.cta-card::before {
  content: '';
  position: absolute;
  inset-inline: 0;
  top: 0;
  height: 3px;
  background: linear-gradient(90deg, transparent, var(--gold), transparent);
  opacity: 0.8;
}
.cta-glow {
  position: absolute;
  z-index: -1;
  inset-inline-end: -80px;
  bottom: -140px;
  width: 360px;
  height: 360px;
  border-radius: 50%;
  background: radial-gradient(circle, rgb(217 176 74 / 0.2), transparent 66%);
}
.cta-eyebrow {
  display: inline-block;
  margin-bottom: 12px;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: var(--gold2);
}
.cta-title {
  margin: 0 0 10px;
  font-size: clamp(26px, 3.6vw, 40px);
  line-height: 1.15;
  color: #fff;
  text-wrap: balance;
}
.cta-text {
  max-width: 58ch;
  margin: 0;
  font-size: 15.5px;
  line-height: 1.75;
  color: #c3baa1;
}
.cta-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  justify-content: flex-end;
}
.cta-btn {
  min-width: 164px;
  padding: 14px 24px;
}
.cta-btn-ghost {
  border-color: rgb(255 255 255 / 0.35);
  color: #f3eedd;
  background: transparent;
}
.cta-btn-ghost:hover {
  background: #fff;
  color: var(--blk);
  border-color: #fff;
}
@media (max-width: 860px) {
  .cta-card {
    grid-template-columns: 1fr;
    text-align: start;
  }
  .cta-actions {
    justify-content: flex-start;
  }
}
@media (max-width: 480px) {
  .cta-btn {
    width: 100%;
  }
}
</style>
