<script setup>
import { computed } from 'vue'
import AppIcon from '@/components/ui/AppIcon.vue'
import ServiceCard from './ServiceCard.vue'
import { services } from '@/data/services'
import { useServicesState } from '@/composables/useServicesState'

const { visibleCount, loadMore, showLess, STEP } = useServicesState()
const visible = computed(() => services.slice(0, visibleCount.value))
const remaining = computed(() => Math.max(services.length - visibleCount.value, 0))
const canCollapse = computed(() => remaining.value === 0 && services.length > STEP)

function collapse() {
  showLess()
  document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })
}
</script>

<template>
  <section id="services" class="section bg-alt">
    <div class="container-x">
      <span v-reveal class="mb-6 block h-1 w-[84px] rounded bg-gradient-to-r from-ink to-gold" />
      <h2 v-reveal class="h2">{{ $t('services.heading') }}</h2>
      <p v-reveal class="lead mb-9">{{ $t('services.lead') }}</p>

      <TransitionGroup
        name="card"
        tag="div"
        class="grid gap-x-7 gap-y-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-8"
      >
        <ServiceCard
          v-for="(s, i) in visible"
          :key="s.id"
          :service="s"
          :index="i"
          :style="{ '--i': i % STEP }"
        />
      </TransitionGroup>

      <div class="mt-10 flex flex-col items-center gap-4">
        <p class="text-sm text-muted" aria-live="polite">
          {{ $t('services.showing', { a: visible.length, b: services.length }) }}
        </p>
        <button type="button" v-if="remaining > 0" class="btn btn-gold px-8 py-3.5 text-base" @click="loadMore">
          <AppIcon name="plus" :size="18" /> {{ $t('services.loadMore') }}
          <span class="rounded-full bg-night/15 px-2.5 py-0.5 text-xs">{{
            $t('services.more', { n: remaining })
          }}</span>
        </button>
        <button
          type="button"
          v-else-if="canCollapse"
          class="btn btn-ghost px-8 py-3.5 text-base"
          @click="collapse"
        >
          {{ $t('services.showLess') }}
        </button>
      </div>
    </div>
  </section>
</template>

<style scoped>
.card-enter-active {
  transition:
    opacity 0.6s,
    transform 0.6s;
  transition-delay: calc(var(--i) * 70ms);
}
.card-leave-active {
  display: none;
}
.card-enter-from {
  opacity: 0;
  transform: translateY(28px);
}
</style>
