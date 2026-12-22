<script setup>
import AppIcon from '@/components/ui/AppIcon.vue'

defineProps({
  service: { type: Object, required: true },
  content: { type: Object, required: true },
  image: { type: String, default: '' },
  name: { type: String, default: '' },
  replace: { type: Function, required: true },
})
</script>

<template>
  <section class="block why-block">
    <div class="why-media" :class="{ 'no-photo': !image }">
      <img v-if="image" :src="image" :alt="name" loading="lazy" />
      <span v-else class="why-media-icon"><AppIcon :name="service.icon" :size="96" /></span>
      <span class="why-badge">
        <strong>{{ content.badgeValue }}</strong>
        <span>{{ content.badgeLabel }}</span>
      </span>
    </div>
    <div class="why-copy">
      <div class="section-head">
        <span class="section-mark" />
        <h2>{{ replace(content.whyTitle) }}</h2>
      </div>
      <p class="body">{{ content.whyLead }}</p>
      <div class="why-features">
        <article v-for="w in content.why" :key="w.title" class="why-feature">
          <span class="why-feature-icon"><AppIcon :name="w.icon" :size="20" /></span>
          <div>
            <h3>{{ w.title }}</h3>
            <p>{{ w.text }}</p>
          </div>
        </article>
      </div>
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
.why-media {
  position: relative;
  height: clamp(220px, 34vw, 320px);
  margin-bottom: 26px;
  overflow: hidden;
  border: 1px solid var(--line);
  border-radius: 20px;
  background: var(--alt);
}
.why-media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}
.why-media::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, transparent 55%, rgba(7, 11, 22, 0.35));
  pointer-events: none;
}
.why-media.no-photo {
  display: grid;
  place-items: center;
  background: linear-gradient(135deg, var(--blk2), var(--blk) 60%, var(--goldd));
}
.why-media-icon {
  color: rgba(245, 221, 145, 0.5);
}
.why-badge {
  position: absolute;
  left: 14px;
  bottom: 14px;
  z-index: 2;
  display: inline-flex;
  flex-direction: column;
  gap: 2px;
  padding: 8px 12px;
  border: 1px solid rgba(245, 221, 145, 0.35);
  border-radius: 10px;
  background: rgba(7, 11, 22, 0.5);
  color: #fff;
  backdrop-filter: blur(8px);
}
[dir='rtl'] .why-badge {
  left: auto;
  right: 14px;
}
.why-badge strong {
  font-size: 18px;
  line-height: 1;
  color: var(--gold2);
}
.why-badge span {
  font-size: 10px;
  line-height: 1.3;
  letter-spacing: 0.03em;
  color: #e7dec8;
}
.why-features {
  display: grid;
  gap: 14px;
  margin-top: 22px;
}
@media (min-width: 640px) {
  .why-features {
    grid-template-columns: 1fr 1fr;
  }
}
.why-feature {
  display: flex;
  gap: 12px;
  padding: 16px;
  border: 1px solid var(--line);
  border-radius: 14px;
  background: var(--sf);
}
.why-feature-icon {
  display: grid;
  place-items: center;
  flex: none;
  width: 38px;
  height: 38px;
  border-radius: 10px;
  background: linear-gradient(135deg, var(--goldd), var(--gold2));
  color: var(--blk);
}
.why-feature h3 {
  font-size: 15.5px;
  margin: 0 0 4px;
  color: var(--ink);
}
.why-feature p {
  margin: 0;
  font-size: 13.5px;
  line-height: 1.6;
  color: var(--mut);
}
@media (max-width: 640px) {
  .why-badge {
    left: 8px;
    bottom: 8px;
    padding: 5px 8px;
    gap: 1px;
    border-radius: 8px;
  }
  [dir='rtl'] .why-badge {
    left: auto;
    right: 8px;
  }
  .why-badge strong {
    font-size: 14px;
  }
  .why-badge span {
    font-size: 8px;
    letter-spacing: 0.02em;
  }
}
</style>
