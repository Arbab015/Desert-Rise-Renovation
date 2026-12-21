<script setup>
import AppIcon from '@/components/ui/AppIcon.vue'

defineProps({
  content: { type: Object, required: true },
  extras: { type: Object, required: true },
  replace: { type: Function, required: true },
})
</script>

<template>
  <section class="block">
    <div class="section-head">
      <span class="section-mark" />
      <h2>{{ replace(content.solutionsTitle) }}</h2>
    </div>
    <p class="body">{{ replace(content.solutionsLead) }}</p>
    <div class="solutions-grid">
      <article v-for="(sol, i) in extras.solutions" :key="sol.title" class="solution-card">
        <span class="solution-num">{{ String(i + 1).padStart(2, '0') }}</span>
        <h3>{{ sol.title }}</h3>
        <p>{{ sol.text }}</p>
      </article>
    </div>
  </section>

  <section class="block">
    <div class="section-head">
      <span class="section-mark" />
      <h2>{{ replace(content.benefitsTitle) }}</h2>
    </div>
    <div class="benefits-grid">
      <article v-for="b in extras.benefits" :key="b.title" class="benefit">
        <span class="benefit-icon"><AppIcon name="check" :size="16" :stroke="2.8" /></span>
        <div>
          <h3>{{ b.title }}</h3>
          <p>{{ b.text }}</p>
        </div>
      </article>
    </div>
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
h3 {
  font-size: 22px;
  font-weight: 700;
  margin-bottom: 14px;
}
.body {
  font-size: 16px;
  line-height: 1.85;
  color: var(--mut);
  margin-bottom: 28px;
}
.solutions-grid {
  display: grid;
  gap: 16px;
  margin-top: 22px;
}
@media (min-width: 620px) {
  .solutions-grid {
    grid-template-columns: 1fr 1fr;
  }
}
.solution-card {
  position: relative;
  padding: 22px;
  border: 1px solid var(--line);
  border-radius: 16px;
  background:
    linear-gradient(180deg, color-mix(in srgb, var(--gold) 6%, var(--sf)) 0%, var(--sf) 120px),
    var(--sf);
  box-shadow: 0 14px 34px -30px var(--sh);
  transition:
    transform 0.3s ease,
    border-color 0.3s ease,
    box-shadow 0.3s ease;
}
.solution-card:hover {
  transform: translateY(-4px);
  border-color: color-mix(in srgb, var(--gold) 55%, var(--line));
  box-shadow: 0 22px 44px -26px var(--sh);
}
.solution-num {
  display: inline-block;
  margin-bottom: 8px;
  font-family: var(--font-display);
  font-size: 26px;
  font-weight: 700;
  line-height: 1;
  color: color-mix(in srgb, var(--gold) 70%, var(--ink));
}
.solution-card h3 {
  font-size: 18px;
  margin: 0 0 8px;
  color: var(--ink);
}
.solution-card p {
  margin: 0;
  font-size: 14.5px;
  line-height: 1.7;
  color: var(--mut);
}
.benefits-grid {
  display: grid;
  gap: 14px;
  margin-top: 20px;
}
@media (min-width: 720px) {
  .benefits-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}
.benefit {
  display: flex;
  gap: 12px;
  padding: 20px;
  border: 1px solid color-mix(in srgb, var(--gold) 22%, transparent);
  border-radius: 16px;
  background: linear-gradient(135deg, var(--blk), var(--blk2));
  color: #fff;
}
.benefit-icon {
  display: grid;
  place-items: center;
  flex: none;
  width: 34px;
  height: 34px;
  border-radius: 10px;
  background: linear-gradient(135deg, var(--goldd), var(--gold2));
  color: var(--blk);
}
.benefit h3 {
  font-size: 15px;
  margin: 0 0 6px;
  color: var(--gold2);
}
.benefit p {
  margin: 0;
  font-size: 13px;
  line-height: 1.6;
  color: #cfc6ad;
}
</style>
