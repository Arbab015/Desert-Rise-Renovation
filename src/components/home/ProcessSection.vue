<script setup>
import AppIcon from '@/components/ui/AppIcon.vue'

const steps = [{ icon: 'chat' }, { icon: 'receipt' }, { icon: 'wrench' }, { icon: 'sparkle' }]
</script>

<template>
  <section id="process" class="section bg-alt">
    <div class="container-x grid gap-14 lg:grid-cols-[.8fr_1.6fr]">
      <div v-reveal>
        <span class="mb-6 block h-1 w-[84px] rounded bg-gradient-to-r from-ink to-gold" />
        <h2 class="h2">{{ $t('process.heading') }}</h2>
        <p class="lead">{{ $t('process.lead') }}</p>
      </div>
      <div class="grid gap-x-11 sm:grid-cols-2">
        <article
          v-for="(step, i) in steps"
          :key="i"
          v-reveal="(i % 2) * 90"
          class="item group flex gap-[18px] border-t border-line py-6 transition-colors duration-300 hover:border-gold"
        >
          <span class="tile" :class="i % 2 ? 'tile-gold' : 'tile-night'">
            <AppIcon :name="step.icon" :size="26" />
            <small class="num">{{ String(i + 1).padStart(2, '0') }}</small>
          </span>
          <div>
            <h3
              class="mb-1 text-[19px] font-bold transition-colors duration-300 group-hover:text-gold-dark dark:group-hover:text-gold-light"
            >
              {{ $t(`process.steps.s${i + 1}.title`) }}
            </h3>
            <p class="text-[15px] text-muted">{{ $t(`process.steps.s${i + 1}.desc`) }}</p>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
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
.num {
  position: absolute;
  right: -6px;
  bottom: -6px;
  display: grid;
  width: 22px;
  height: 22px;
  place-items: center;
  border-radius: 50%;
  background: var(--sf);
  color: var(--ink);
  font-size: 10px;
  font-weight: 800;
  box-shadow: 0 3px 10px -3px var(--sh);
}
.item:hover .tile {
  transform: translateY(-5px) rotate(-6deg) scale(1.06);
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
.tile-gold {
  background: linear-gradient(135deg, var(--goldd), var(--gold2));
  color: var(--blk);
}
</style>
