<script setup>
import AppIcon from '@/components/ui/AppIcon.vue'

defineProps({
  content: { type: Object, required: true },
  steps: { type: Array, required: true },
})
</script>

<template>
  <section class="block">
    <div class="section-head">
      <span class="section-mark" />
      <h2>{{ content.processTitle }}</h2>
    </div>
    <p class="body">{{ content.processLead }}</p>
    <ol class="process-list">
      <li v-for="p in steps" :key="p.n" class="process-step">
        <span class="process-num">{{ String(p.n).padStart(2, '0') }}</span>
        <span class="process-icon"><AppIcon :name="p.icon" :size="20" /></span>
        <h3>{{ p.title }}</h3>
        <p>{{ p.desc }}</p>
      </li>
    </ol>
  </section>
</template>

<style scoped>
.block {
  margin-bottom: 42px;
}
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
.process-list {
  display: grid;
  gap: 14px;
  margin: 22px 0 0;
  padding: 0;
  list-style: none;
}
@media (min-width: 640px) {
  .process-list {
    grid-template-columns: 1fr 1fr;
  }
}
.process-step {
  position: relative;
  padding: 22px 20px 20px;
  border: 1px solid var(--line);
  border-radius: 16px;
  background: var(--sf);
}
.process-num {
  position: absolute;
  top: 14px;
  right: 16px;
  font-family: var(--font-display);
  font-size: 22px;
  font-weight: 700;
  color: color-mix(in srgb, var(--gold) 55%, var(--ink));
  opacity: 0.5;
}
[dir='rtl'] .process-num {
  right: auto;
  left: 16px;
}
.process-icon {
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  margin-bottom: 12px;
  border: 1px solid color-mix(in srgb, var(--gold) 28%, var(--line));
  border-radius: 11px;
  background: color-mix(in srgb, var(--gold) 14%, transparent);
  color: var(--goldd);
}
.process-step h3 {
  font-size: 16px;
  margin: 0 0 6px;
  color: var(--ink);
}
.process-step p {
  margin: 0;
  font-size: 13.5px;
  line-height: 1.65;
  color: var(--mut);
}
</style>
