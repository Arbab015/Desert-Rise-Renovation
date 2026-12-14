<script setup>
import AppIcon from '@/components/ui/AppIcon.vue'
import PageHero from '@/components/layout/PageHero.vue'
import CtaBand from '@/components/layout/CtaBand.vue'
import teamPortrait from '@/assets/images/Desert Rise Renovation Team Portrait.png'
import teamWork from '@/assets/images/Desert Rise Renovation Team at Work.png'

const values = [
  { key: 'craft', icon: 'hammer' },
  { key: 'honesty', icon: 'receipt' },
  { key: 'care', icon: 'sparkle' },
  { key: 'reliability', icon: 'clock' },
]
</script>

<template>
  <div>
    <PageHero
      :eyebrow="$t('pages.mission.eyebrow')"
      :title="$t('pages.mission.title')"
      :lead="$t('pages.mission.lead')"
      :image="teamPortrait"
      :image-alt="$t('pages.mission.title')"
      :breadcrumb="[{ label: $t('nav.about'), to: '/about' }, { label: $t('nav.mission') }]"
    />

    <section class="section mission-main">
      <div class="container-x mission-grid">
        <div v-reveal class="mission-media">
          <img :src="teamWork" :alt="$t('pages.mission.missionTitle')" loading="lazy" />
          <div class="mission-quote">
            <span class="quote-mark" aria-hidden="true">“</span>
            <p>{{ $t('pages.mission.lead') }}</p>
          </div>
        </div>

        <div class="mission-copy">
          <article v-reveal class="mission-block">
            <span class="block-num">01</span>
            <div>
              <h2 class="block-title">{{ $t('pages.mission.missionTitle') }}</h2>
              <p>{{ $t('pages.mission.missionText') }}</p>
            </div>
          </article>
          <article v-reveal="80" class="mission-block">
            <span class="block-num">02</span>
            <div>
              <h2 class="block-title">{{ $t('pages.mission.visionTitle') }}</h2>
              <p>{{ $t('pages.mission.visionText') }}</p>
            </div>
          </article>
        </div>
      </div>
    </section>

    <section class="section mission-values">
      <div class="container-x">
        <div v-reveal class="section-head">
          <span class="eyebrow eyebrow-dark mb-4">{{ $t('pages.mission.eyebrow') }}</span>
          <h2 class="h2">{{ $t('pages.mission.valuesTitle') }}</h2>
        </div>
        <div class="values-grid">
          <article
            v-for="(v, i) in values"
            :key="v.key"
            v-reveal="i * 70"
            class="value-card"
          >
            <span class="value-icon"><AppIcon :name="v.icon" :size="22" /></span>
            <h3>{{ $t(`pages.mission.values.${v.key}.title`) }}</h3>
            <p>{{ $t(`pages.mission.values.${v.key}.desc`) }}</p>
          </article>
        </div>
      </div>
    </section>

    <CtaBand
      :title="$t('pages.mission.ctaTitle')"
      :text="$t('pages.mission.ctaText')"
      :button-label="$t('pages.mission.ctaButton')"
      to="/contact"
      :secondary-label="$t('nav.services')"
      secondary-to="/#services"
    />
  </div>
</template>

<style scoped>
.eyebrow-dark {
  color: var(--goldd);
}
.eyebrow-dark::before,
.eyebrow-dark::after {
  background: var(--goldd);
}
:global([data-theme='dark'] .eyebrow-dark) {
  color: var(--gold2);
}
:global([data-theme='dark'] .eyebrow-dark::before),
:global([data-theme='dark'] .eyebrow-dark::after) {
  background: var(--gold);
}

.mission-grid {
  display: grid;
  grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
  align-items: center;
  gap: clamp(28px, 4.5vw, 60px);
}
.mission-media {
  position: relative;
  border-radius: 26px;
  overflow: hidden;
  border: 1px solid var(--line);
  box-shadow: 0 34px 70px -46px var(--sh);
  aspect-ratio: 4 / 4.6;
}
.mission-media::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, transparent 45%, rgb(7 11 22 / 0.78));
  pointer-events: none;
}
.mission-media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.9s cubic-bezier(0.22, 1, 0.36, 1);
}
.mission-media:hover img {
  transform: scale(1.04);
}
.mission-quote {
  position: absolute;
  z-index: 2;
  inset-inline: 20px;
  bottom: 20px;
  padding: 20px 22px 20px 50px;
  border-radius: 18px;
  border: 1px solid rgb(255 255 255 / 0.2);
  background: rgb(7 11 22 / 0.62);
  color: #f3eedd;
  backdrop-filter: blur(10px);
}
[dir='rtl'] .mission-quote {
  padding: 20px 50px 20px 22px;
}
.mission-quote p {
  margin: 0;
  font-size: 14px;
  line-height: 1.7;
}
.quote-mark {
  position: absolute;
  inset-inline-start: 18px;
  top: 6px;
  font-family: var(--font-display);
  font-size: 54px;
  line-height: 1;
  color: var(--gold2);
  opacity: 0.85;
}
[dir='rtl'] .quote-mark {
  inset-inline-start: auto;
  inset-inline-end: 18px;
}

.mission-copy {
  display: grid;
  gap: 26px;
}
.mission-block {
  display: flex;
  gap: 20px;
  padding-bottom: 26px;
  border-bottom: 1px solid var(--line);
}
.mission-block:last-child {
  border-bottom: 0;
  padding-bottom: 0;
}
.block-num {
  flex: none;
  font-family: var(--font-display);
  font-size: 22px;
  font-weight: 700;
  color: var(--goldd);
}
:global([data-theme='dark'] .block-num) {
  color: var(--gold2);
}
.block-title {
  margin: 0 0 10px;
  font-size: clamp(22px, 2.6vw, 28px);
  color: var(--ink);
}
.mission-block p {
  margin: 0;
  color: var(--mut);
  font-size: 15.5px;
  line-height: 1.85;
}

.section-head {
  max-width: 640px;
  margin-bottom: 38px;
}
.values-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 18px;
}
.value-card {
  position: relative;
  overflow: hidden;
  padding: 26px 24px 28px;
  border: 1px solid var(--line);
  border-radius: 20px;
  background: linear-gradient(180deg, color-mix(in srgb, var(--gold) 6%, var(--sf)) 0%, var(--sf) 150px);
  box-shadow: 0 18px 40px -34px var(--sh);
  transition:
    transform 0.35s ease,
    border-color 0.35s ease,
    box-shadow 0.35s ease;
}
.value-card::before {
  content: '';
  position: absolute;
  inset-inline: 24px;
  top: 0;
  height: 3px;
  border-radius: 0 0 8px 8px;
  background: linear-gradient(90deg, transparent, var(--gold), transparent);
  opacity: 0.55;
}
.value-card:hover {
  transform: translateY(-6px);
  border-color: color-mix(in srgb, var(--gold) 55%, var(--line));
  box-shadow: 0 30px 54px -34px var(--sh);
}
.value-icon {
  display: grid;
  place-items: center;
  width: 50px;
  height: 50px;
  margin-bottom: 16px;
  border-radius: 14px;
  color: var(--gold2);
  background: linear-gradient(135deg, var(--blk2), var(--blk));
  box-shadow: 0 12px 24px -14px var(--sh);
}
.value-card h3 {
  margin: 0 0 7px;
  font-size: 1.08rem;
  color: var(--ink);
}
.value-card p {
  margin: 0;
  color: var(--mut);
  font-size: 14px;
  line-height: 1.65;
}

@media (max-width: 960px) {
  .mission-grid {
    grid-template-columns: 1fr;
  }
  .mission-media {
    aspect-ratio: 16 / 10;
  }
  .values-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
@media (max-width: 620px) {
  .values-grid {
    grid-template-columns: 1fr;
  }
}
</style>
