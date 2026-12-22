<script setup>
import { RouterLink } from 'vue-router'
import AppIcon from '@/components/ui/AppIcon.vue'

defineProps({
  eyebrow: { type: String, default: '' },
  title: { type: String, required: true },
  lead: { type: String, default: '' },
  image: { type: String, default: '' },
  breadcrumb: { type: Array, default: () => [] },
  variant: { type: String, default: 'default' },
})
</script>

<template>
  <section
    class="page-hero"
    :class="[{ 'has-image': image }, variant !== 'default' ? `is-${variant}` : '']"
  >
    <div v-if="image" class="hero-bg" aria-hidden="true">
      <img :src="image" alt="" decoding="async" fetchpriority="high" loading="eager" />
    </div>
    <div class="hero-glow hero-glow-a" aria-hidden="true" />
    <div class="hero-glow hero-glow-b" aria-hidden="true" />

    <div class="container-x hero-inner">
      <nav v-if="breadcrumb.length" class="crumbs" :aria-label="$t('common.breadcrumb')">
        <RouterLink to="/">{{ $t('common.home') }}</RouterLink>
        <template v-for="(crumb, i) in breadcrumb" :key="i">
          <AppIcon name="chevronRight" :size="12" class="flip-rtl crumb-arrow" />
          <RouterLink v-if="crumb.to" :to="crumb.to">{{ crumb.label }}</RouterLink>
          <span v-else aria-current="page">{{ crumb.label }}</span>
        </template>
      </nav>

      <span v-if="eyebrow" class="eyebrow hero-eyebrow">{{ eyebrow }}</span>
      <h1 class="hero-title">{{ title }}</h1>
      <p v-if="lead" class="hero-lead">{{ lead }}</p>

      <div v-if="$slots.default" class="hero-actions">
        <slot />
      </div>
    </div>
  </section>
</template>

<style scoped>
.page-hero {
  position: relative;
  overflow: hidden;
  background:
    radial-gradient(ellipse 60% 70% at 15% 0%, rgb(217 176 74 / 0.18), transparent 65%),
    radial-gradient(ellipse 50% 60% at 100% 20%, rgb(217 176 74 / 0.1), transparent 70%),
    linear-gradient(160deg, #0a1224 0%, var(--blk) 70%);
  color: #f3eedd;
  isolation: isolate;
}
.hero-bg {
  position: absolute;
  inset: 0;
  z-index: -2;
}
.hero-bg img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
  opacity: 0.4;
  filter: saturate(0.9) contrast(1.05);
}
.has-image::after {
  content: '';
  position: absolute;
  inset: 0;
  z-index: -1;
  background:
    linear-gradient(180deg, rgb(7 11 22 / 0.55) 0%, rgb(7 11 22 / 0.78) 60%, var(--blk) 100%),
    linear-gradient(90deg, rgb(7 11 22 / 0.85) 0%, transparent 70%);
}

/* Media hero — used on the team page (identical in light & dark) */
.is-service {
  background:
    radial-gradient(ellipse 70% 95% at 16% -8%, rgb(217 176 74 / 0.34), transparent 58%),
    radial-gradient(ellipse 55% 85% at 94% 4%, rgb(245 221 145 / 0.16), transparent 60%),
    linear-gradient(165deg, #2a2114 0%, #1a2138 46%, #151d34 100%);
  border-bottom: 1px solid rgb(245 221 145 / 0.42);
  box-shadow:
    inset 0 1px 0 rgb(245 221 145 / 0.16),
    0 30px 66px -52px rgb(217 176 74 / 0.35),
    0 30px 70px -54px rgb(0 0 0 / 0.95);
}
.is-service::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: -1;
  background-image:
    linear-gradient(rgb(245 221 145 / 0.045) 1px, transparent 1px),
    linear-gradient(90deg, rgb(245 221 145 / 0.045) 1px, transparent 1px);
  background-size: 62px 62px;
  -webkit-mask-image: radial-gradient(ellipse 55% 80% at 80% 18%, #000 0%, transparent 72%);
  mask-image: radial-gradient(ellipse 55% 80% at 80% 18%, #000 0%, transparent 72%);
  pointer-events: none;
}
.is-service .hero-bg img {
  opacity: 0.36;
  object-position: center 36%;
  filter: sepia(0.25) saturate(0.9) contrast(1.06) brightness(0.94);
}
.is-service.has-image::after {
  background:
    radial-gradient(
      ellipse 72% 95% at 10% 0%,
      rgb(8 11 20 / 0.86) 0%,
      rgb(8 11 20 / 0.45) 40%,
      transparent 68%
    ),
    linear-gradient(
      180deg,
      rgb(10 12 22 / 0.06) 0%,
      rgb(10 13 26 / 0.22) 55%,
      rgb(10 13 26 / 0.44) 100%
    );
}
.is-service .hero-title {
  text-shadow: 0 2px 30px rgb(7 10 20 / 0.5);
}
.hero-glow {
  position: absolute;
  z-index: -1;
  border-radius: 50%;
  pointer-events: none;
}
.hero-glow-a {
  top: -160px;
  inset-inline-end: -120px;
  width: 420px;
  height: 420px;
  background: radial-gradient(circle, rgb(217 176 74 / 0.22), transparent 65%);
}
.hero-glow-b {
  bottom: -220px;
  inset-inline-start: -160px;
  width: 460px;
  height: 460px;
  background: radial-gradient(circle, rgb(217 176 74 / 0.1), transparent 68%);
}
.hero-inner {
  position: relative;
  padding-block: clamp(44px, 6vw, 84px) clamp(40px, 5.2vw, 68px);
}
.crumbs {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  margin-bottom: 20px;
  font-size: 12.5px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #b8af96;
}
.crumbs a {
  color: #d9d0b6;
  text-decoration: none;
  transition: color 0.25s;
}
.crumbs a:hover {
  color: var(--gold2);
}
.crumb-arrow {
  color: var(--gold);
  opacity: 0.8;
}
.hero-eyebrow {
  margin-bottom: 16px;
  color: var(--gold2);
}
.hero-title {
  margin: 0 0 18px;
  max-width: 24ch;
  font-size: clamp(34px, 5.2vw, 60px);
  line-height: 1.08;
  color: #fff;
  text-wrap: balance;
}
.hero-lead {
  max-width: 64ch;
  font-size: clamp(15px, 1.5vw, 17px);
  line-height: 1.75;
  color: #c8bfa6;
}
.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 30px;
}
@media (max-width: 640px) {
  .crumbs {
    margin-bottom: 20px;
    font-size: 11.5px;
  }
  .hero-title {
    max-width: none;
  }
}
</style>
