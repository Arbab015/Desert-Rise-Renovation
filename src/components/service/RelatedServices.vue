<script setup>
import { RouterLink } from 'vue-router'
import AppIcon from '@/components/ui/AppIcon.vue'

defineProps({
  services: { type: Array, required: true },
})
</script>

<template>
  <div class="side-card side-services">
    <div class="side-head">
      <h4>{{ $t('services.detail.other') }}</h4>
      <span class="side-count">{{ services.length }}</span>
    </div>
    <nav class="side-links" :aria-label="$t('services.detail.other')">
      <RouterLink
        v-for="s in services"
        :key="s.id"
        :to="`/services/${s.id}`"
        class="side-link"
      >
        <span class="side-link-icon"><AppIcon :name="s.icon" :size="16" /></span>
        <span class="side-link-text">{{ $t(`services.items.${s.id}.name`) }}</span>
        <AppIcon name="arrow" :size="14" class="side-link-arrow flip-rtl" />
      </RouterLink>
    </nav>
  </div>
</template>

<style scoped>
.side-card {
  padding: 24px;
  border: 1px solid var(--line);
  border-radius: 20px;
  background: var(--sf);
  box-shadow: 0 16px 38px -30px var(--sh);
}
.side-services {
  max-height: min(560px, calc(100vh - 120px));
  display: flex;
  flex-direction: column;
}
.side-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 14px;
}
h4 {
  font-size: 20px;
  font-weight: 700;
  margin: 0;
  color: var(--ink);
}
.side-count {
  display: grid;
  place-items: center;
  min-width: 30px;
  height: 30px;
  padding: 0 8px;
  border-radius: 999px;
  background: color-mix(in srgb, var(--gold) 14%, transparent);
  color: var(--goldd);
  font-size: 12px;
  font-weight: 700;
}
.side-links {
  display: grid;
  gap: 2px;
  max-height: 420px;
  overflow: auto;
  padding-inline-end: 6px;
  scrollbar-width: thin;
  scrollbar-color: color-mix(in srgb, var(--gold) 55%, var(--line)) transparent;
}
@media (min-width: 1080px) {
  .side-services .side-links {
    max-height: none;
    min-height: 0;
    flex: 1;
  }
}
.side-links::-webkit-scrollbar {
  width: 5px;
}
.side-links::-webkit-scrollbar-thumb {
  background: color-mix(in srgb, var(--gold) 55%, var(--line));
  border-radius: 999px;
}
.side-link {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 9px 8px;
  border-radius: 10px;
  color: var(--ink);
  text-decoration: none;
  font-weight: 500;
  font-size: 14px;
  line-height: 1.35;
  transition:
    background 0.25s ease,
    color 0.25s ease,
    transform 0.25s ease;
}
.side-link:hover {
  background: color-mix(in srgb, var(--gold) 8%, transparent);
  color: var(--goldd);
  transform: translateX(2px);
}
.side-link + .side-link {
  border-top: 1px solid var(--line);
}
.side-link-icon {
  display: grid;
  place-items: center;
  width: 32px;
  height: 32px;
  flex: none;
  border-radius: 9px;
  background: linear-gradient(
    135deg,
    color-mix(in srgb, var(--gold) 22%, transparent),
    color-mix(in srgb, var(--gold) 8%, transparent)
  );
  border: 1px solid color-mix(in srgb, var(--gold) 30%, var(--line));
  color: var(--goldd);
  transition:
    transform 0.25s ease,
    background 0.25s ease,
    color 0.25s ease;
}
.side-link:hover .side-link-icon {
  transform: scale(1.04);
  background: linear-gradient(135deg, var(--goldd), var(--gold2));
  color: #1a1407;
  border-color: transparent;
}
.side-link-text {
  min-width: 0;
  line-height: 1.4;
}
.side-link-arrow {
  margin-inline-start: auto;
  color: var(--mut);
  flex: none;
}
@media (max-width: 1079px) {
  .side-services {
    display: none;
  }
}
</style>
