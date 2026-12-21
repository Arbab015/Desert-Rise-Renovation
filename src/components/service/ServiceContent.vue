<script setup>
import AppIcon from '@/components/ui/AppIcon.vue'

defineProps({
  service: { type: Object, required: true },
})
</script>

<template>
  <div class="section-head">
    <span class="section-mark" />
    <h2>{{ $t('services.detail.about') }}</h2>
  </div>
  <p class="body">{{ $t(`services.items.${service.id}.detailBody`) }}</p>

  <h3 class="includes-title">{{ $t('services.detail.includes') }}</h3>
  <ul class="includes">
    <li v-for="n in 4" :key="n">
      <span class="dot"><AppIcon name="check" :size="14" /></span>
      {{ $t(`services.items.${service.id}.inc${n}`) }}
    </li>
  </ul>
</template>

<style scoped>
.section-head {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 12px;
}
.section-mark {
  width: 42px;
  height: 4px;
  flex: none;
  border-radius: 999px;
  background: linear-gradient(90deg, var(--goldd), var(--gold2));
}
h2 {
  font-size: 30px;
  font-weight: 700;
  margin-bottom: 0;
}
.body {
  font-size: 16px;
  line-height: 1.85;
  color: var(--mut);
  margin-bottom: 28px;
}
h3 {
  font-size: 22px;
  font-weight: 700;
  margin-bottom: 14px;
}
.includes-title {
  margin-top: 0;
}
.includes {
  list-style: none;
  padding: 0;
  margin: 0 0 36px;
  display: grid;
  gap: 12px;
}
@media (min-width: 640px) {
  .includes {
    grid-template-columns: 1fr 1fr;
  }
}
.includes li {
  display: flex;
  gap: 10px;
  align-items: flex-start;
  color: var(--ink);
}
.dot {
  width: 24px;
  height: 24px;
  flex: none;
  border-radius: 50%;
  display: grid;
  place-items: center;
  background: linear-gradient(135deg, var(--goldd), var(--gold2));
  color: var(--blk);
  margin-top: 1px;
}
</style>
