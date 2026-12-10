<script setup>
import { RouterLink } from 'vue-router'
import AppIcon from '@/components/ui/AppIcon.vue'

defineProps({
  service: { type: Object, required: true },
  index: { type: Number, default: 0 },
})
</script>

<template>
  <article class="svc group">
    <div class="svc-media" :class="[service.image ? 'has-photo' : `v${index % 4}`]">
      <img
        v-if="service.image"
        :src="service.image"
        :alt="$t(`services.items.${service.id}.name`)"
        loading="lazy"
        decoding="async"
      />
      <AppIcon v-else :name="service.icon" :size="180" :stroke="0.7" class="wm" />
    </div>
    <div class="svc-body">
      <div class="head">
        <span class="tile tile-night"
          ><AppIcon :name="service.icon" :size="22" :stroke="1.8"
        /></span>
        <h3>{{ $t(`services.items.${service.id}.name`) }}</h3>
      </div>
      <p>{{ $t(`services.items.${service.id}.desc`) }}</p>
      <RouterLink :to="`/services/${service.id}`" class="visit">
        {{ $t('services.visit') }}
        <AppIcon name="arrow" :size="18" class="flip-rtl arrow" />
      </RouterLink>
    </div>
  </article>
</template>

<style scoped>
.svc {
  position: relative;
  display: flex;
  height: 100%;
  flex-direction: column;
  overflow: hidden;
  border: 1px solid var(--line);
  border-radius: 20px;
  background: linear-gradient(
    180deg,
    var(--sf) 0%,
    color-mix(in srgb, var(--sf) 94%, var(--gold) 6%) 100%
  );
  box-shadow: 0 8px 22px -14px var(--sh);
  transition:
    transform 0.4s cubic-bezier(0.2, 0.8, 0.2, 1),
    box-shadow 0.4s,
    border-color 0.4s;
}
.tile {
  position: relative;
  display: grid;
  place-items: center;
  flex: none;
  width: 54px;
  height: 54px;
  border-radius: 14px;
  box-shadow: 0 12px 22px -10px var(--sh);
  transition: transform 0.4s;
}
.tile-night {
  background: linear-gradient(135deg, var(--blk2), var(--blk));
  color: var(--gold2);
}
:global([data-theme='dark'] .tile-night) {
  background: linear-gradient(135deg, #1b2a4d 0%, #0b1322 100%);
  color: var(--gold2);
  box-shadow:
    inset 0 0 0 1px color-mix(in srgb, var(--gold) 45%, transparent),
    0 12px 22px -10px rgba(0, 0, 0, 0.6);
}
.svc::before {
  content: '';
  position: absolute;
  inset-inline: 0;
  top: 0;
  z-index: 2;
  height: 3px;
  background: linear-gradient(90deg, transparent, var(--gold), transparent);
  opacity: 0;
  transition: opacity 0.4s ease;
  pointer-events: none;
}
.svc:hover,
.svc:focus-within {
  transform: translateY(-8px);
  border-color: color-mix(in srgb, var(--gold) 60%, var(--line));
  box-shadow:
    0 30px 52px -26px var(--sh),
    0 0 0 1px color-mix(in srgb, var(--gold) 22%, transparent);
}
.svc:hover::before,
.svc:focus-within::before {
  opacity: 1;
}
.svc-media {
  position: relative;
  height: 214px;
  flex: none;
  overflow: hidden;
  background: var(--tint);
}
.svc-media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.7s cubic-bezier(0.2, 0.8, 0.2, 1);
}
.svc:hover .svc-media img {
  transform: scale(1.07);
}
.svc-media::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgb(0 0 0 / 0.3), transparent 45%, rgb(0 0 0 / 0.2));
  pointer-events: none;
}
.svc-media:not(.has-photo) {
  background:
    repeating-linear-gradient(0deg, rgb(255 255 255 / 0.05) 0 1px, transparent 1px 22px),
    repeating-linear-gradient(90deg, rgb(255 255 255 / 0.05) 0 1px, transparent 1px 22px), var(--g);
}
.v0 {
  --g: linear-gradient(135deg, var(--blk), var(--tint) 62%, var(--goldd));
}
.v1 {
  --g: linear-gradient(135deg, var(--goldd), var(--gold) 55%, var(--gold2));
}
.v2 {
  --g: linear-gradient(135deg, var(--blk2), var(--blk));
}
.v3 {
  --g: linear-gradient(135deg, #fff3cf, var(--gold));
}
.wm {
  position: absolute;
  inset-inline-end: -18px;
  bottom: -26px;
  color: rgb(255 255 255 / 0.28);
  transition: transform 0.7s;
}
.v1 .wm,
.v3 .wm {
  color: rgb(7 11 22 / 0.2);
}
.svc:hover .wm {
  transform: scale(1.08) rotate(-6deg);
}
.svc-body {
  display: flex;
  flex: 1;
  flex-direction: column;
  padding: 24px;
  text-align: start;
}
.head {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 12px;
}
.badge {
  position: relative;
  display: grid;
  place-items: center;
  width: 50px;
  height: 50px;
  flex: none;
  border-radius: 15px;
  color: #fff;
  background: linear-gradient(135deg, #f59a5a 0%, #e06a2f 52%, #c24f1d 100%);
  box-shadow:
    0 12px 24px -12px rgba(224, 106, 47, 0.7),
    inset 0 1px 0 rgba(255, 255, 255, 0.35);
  transition:
    transform 0.45s cubic-bezier(0.2, 0.8, 0.2, 1),
    box-shadow 0.45s ease;
}
.badge::after {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: inherit;
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.18);
  pointer-events: none;
}
.svc:hover .badge,
.svc:focus-within .badge {
  transform: translateY(-2px) rotate(-6deg) scale(1.05);
  box-shadow:
    0 16px 30px -12px rgba(224, 106, 47, 0.82),
    inset 0 1px 0 rgba(255, 255, 255, 0.42);
}
h3 {
  font-size: 1.22rem;
  font-weight: 700;
  line-height: 1.25;
  transition: color 0.3s ease;
}
.svc:hover h3 {
  color: var(--gold-dark);
}
:global([data-theme='dark'] .svc:hover h3) {
  color: var(--gold-light);
}
p {
  flex: 1;
  margin-bottom: 18px;
  font-size: 0.93rem;
  line-height: 1.65;
  color: var(--mut);
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.visit {
  display: inline-flex;
  width: fit-content;
  align-items: center;
  gap: 8px;
  padding: 10px 18px;
  border-radius: 999px;
  background-image: linear-gradient(135deg, var(--goldd), var(--gold) 45%, var(--gold2));
  background-size: 200% 100%;
  color: var(--blk);
  font-size: 13px;
  font-weight: 700;
  text-decoration: none;
  box-shadow: 0 8px 18px -12px var(--gold);
  transition:
    transform 0.25s,
    box-shadow 0.25s,
    background-position 0.4s ease;
}
.visit:hover {
  transform: translateY(-2px);
  background-position: 100% 0;
  box-shadow: 0 12px 22px -10px var(--gold);
}
.arrow {
  transition: transform 0.3s;
}
.visit:hover .arrow {
  transform: translateX(4px);
}
[dir='rtl'] .visit:hover .arrow {
  transform: scaleX(-1) translateX(4px);
}
</style>
