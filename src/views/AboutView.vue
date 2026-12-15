<script setup>
import { RouterLink } from 'vue-router'
import AppIcon from '@/components/ui/AppIcon.vue'
import StatCounter from '@/components/ui/StatCounter.vue'
import PageHero from '@/components/layout/PageHero.vue'
import CtaBand from '@/components/layout/CtaBand.vue'
import { team } from '@/data/team'
import dubaiTeam from '@/assets/images/Desert Rise Team at Dubai Skyline.png'
import teamWork from '@/assets/images/Desert Rise Renovation Team at Work.png'
import teamPortrait from '@/assets/images/Desert Rise Renovation Team Portrait.png'

const stats = ['years', 'projects', 'specialists', 'support']
const values = [
  { key: 'quality', icon: 'shield' },
  { key: 'transparency', icon: 'receipt' },
  { key: 'care', icon: 'sparkle' },
]
const approach = ['step1', 'step2', 'step3', 'step4']
const clientTypes = [
  { key: 'homeowners', icon: 'home' },
  { key: 'landlords', icon: 'building' },
  { key: 'holiday', icon: 'sparkle' },
  { key: 'managers', icon: 'clipboard' },
  { key: 'businesses', icon: 'shop' },
]
const teamTeaser = team.slice(0, 4)
const extraTeam = Math.max(team.length - teamTeaser.length, 0)
const pad = (n) => String(n).padStart(2, '0')
</script>

<template>
  <div class="about-page">
    <PageHero
      variant="service"
      :eyebrow="$t('pages.about.eyebrow')"
      :title="$t('pages.about.title')"
      :lead="$t('pages.about.lead')"
      :image="dubaiTeam"
      :image-alt="$t('pages.about.title')"
      :breadcrumb="[{ label: $t('nav.about') }]"
    />

    <section class="section about-intro">
      <div class="container-x about-grid">
        <div v-reveal class="about-copy">
          <span class="eyebrow eyebrow-dark mb-5">{{ $t('pages.about.introEyebrow') }}</span>
          <h2 class="h2">{{ $t('pages.about.introTitle') }}</h2>
          <p class="lead">{{ $t('pages.about.intro1') }}</p>
          <p class="about-text">{{ $t('pages.about.intro2') }}</p>
          <div class="about-actions">
            <RouterLink to="/#services" class="about-link">
              {{ $t('nav.services') }}
              <AppIcon name="arrow" :size="16" class="flip-rtl" />
            </RouterLink>
            <RouterLink to="/team" class="about-link">
              {{ $t('pages.about.teamCta') }}
              <AppIcon name="arrow" :size="16" class="flip-rtl" />
            </RouterLink>
          </div>
        </div>

        <div v-reveal="90" class="about-media">
          <img
            :src="teamWork"
            :alt="$t('pages.about.introTitle')"
            loading="lazy"
            decoding="async"
          />
          <div class="about-badge">
            <strong>{{ $t('pages.about.badgeValue') }}</strong>
            <span>{{ $t('pages.about.badgeLabel') }}</span>
          </div>
        </div>
      </div>
    </section>

    <section class="stats-band">
      <div class="container-x stats-grid">
        <div v-for="(key, i) in stats" :key="key" v-reveal="i * 70" class="stat">
          <strong><StatCounter :value="$t(`pages.about.stats.${key}.value`)" /></strong>
          <span>{{ $t(`pages.about.stats.${key}.label`) }}</span>
        </div>
      </div>
    </section>

    <section class="section about-approach">
      <div class="container-x approach-grid">
        <div v-reveal class="approach-media">
          <div class="approach-frame">
            <img
              :src="teamPortrait"
              :alt="$t('pages.about.approachTitle')"
              loading="lazy"
              decoding="async"
            />
          </div>
          <div class="approach-quote">
            <span class="quote-mark" aria-hidden="true">“</span>
            <p>{{ $t('pages.about.approachQuote') }}</p>
          </div>
        </div>

        <div class="approach-copy">
          <span v-reveal class="eyebrow eyebrow-dark mb-4">{{
            $t('pages.about.approachEyebrow')
          }}</span>
          <h2 v-reveal class="h2">{{ $t('pages.about.approachTitle') }}</h2>
          <p v-reveal class="lead">{{ $t('pages.about.approachLead') }}</p>

          <ol class="approach-steps">
            <li v-for="(key, i) in approach" :key="key" v-reveal="i * 60" class="approach-step">
              <span class="step-num">{{ String(i + 1).padStart(2, '0') }}</span>
              <div class="step-body">
                <h3>{{ $t(`pages.about.approachSteps.${key}.title`) }}</h3>
                <p>{{ $t(`pages.about.approachSteps.${key}.desc`) }}</p>
              </div>
            </li>
          </ol>
        </div>
      </div>
    </section>

    <section class="section about-values bg-alt">
      <div class="container-x">
        <div v-reveal class="section-head">
          <span class="eyebrow eyebrow-dark mb-4">{{ $t('pages.about.valuesEyebrow') }}</span>
          <h2 class="h2">{{ $t('pages.about.valuesTitle') }}</h2>
          <p class="lead">{{ $t('pages.about.valuesLead') }}</p>
        </div>

        <div class="principles">
          <article v-for="(v, i) in values" :key="v.key" v-reveal="i * 70" class="principle">
            <span class="principle-tile" :class="i % 2 ? 'tile-gold' : 'tile-night'">
              <AppIcon :name="v.icon" :size="26" />
              <small class="principle-num" aria-hidden="true">{{ pad(i + 1) }}</small>
            </span>
            <div class="principle-body">
              <h3>{{ $t(`pages.about.values.${v.key}.title`) }}</h3>
              <p>{{ $t(`pages.about.values.${v.key}.desc`) }}</p>
            </div>
          </article>
        </div>
      </div>
    </section>

    <section class="section about-clients">
      <div class="container-x">
        <div v-reveal class="clients-band">
          <div class="clients-copy">
            <span class="eyebrow eyebrow-dark mb-4">{{ $t('pages.about.clientsEyebrow') }}</span>
            <h2 class="h2">{{ $t('pages.about.clientsTitle') }}</h2>
            <p class="lead">{{ $t('pages.about.clientsLead') }}</p>
          </div>
          <div class="client-types">
            <span v-for="c in clientTypes" :key="c.key" class="client-chip">
              <AppIcon :name="c.icon" :size="18" />
              {{ $t(`pages.about.clients.${c.key}`) }}
            </span>
          </div>
        </div>
      </div>
    </section>

    <section class="section about-people">
      <div class="container-x people-teaser">
        <div class="people-avatars">
          <img
            v-for="m in teamTeaser"
            :key="m.id"
            :src="m.photo"
            :alt="m.name"
            :title="m.name"
            class="avatar"
            loading="lazy"
            decoding="async"
          />
          <span v-if="extraTeam" class="avatar avatar-more">+{{ extraTeam }}</span>
        </div>
        <div class="people-copy">
          <span class="eyebrow eyebrow-dark mb-4">{{ $t('pages.about.teamEyebrow') }}</span>
          <h2 class="h2">{{ $t('pages.about.teamTitle') }}</h2>
          <p class="lead">{{ $t('pages.about.teamLead') }}</p>
          <RouterLink to="/team" class="btn btn-gold people-cta">
            {{ $t('pages.about.teamCta') }}
            <AppIcon name="arrowUpRight" :size="17" />
          </RouterLink>
        </div>
      </div>
    </section>

    <CtaBand
      :title="$t('pages.about.ctaTitle')"
      :text="$t('pages.about.ctaText')"
      :button-label="$t('pages.about.ctaButton')"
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

.about-page .section {
  padding-block: clamp(40px, 4.5vw, 60px);
}

.about-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.05fr) minmax(0, 0.95fr);
  align-items: center;
  gap: clamp(28px, 4vw, 56px);
}
.about-copy .h2 {
  margin-bottom: 16px;
}
.about-text {
  margin-top: 14px;
  color: var(--mut);
  font-size: 15px;
  line-height: 1.8;
  max-width: 60ch;
}
.about-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 22px;
  margin-top: 26px;
}
.about-link {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding-bottom: 4px;
  border-bottom: 1px solid color-mix(in srgb, var(--gold) 60%, transparent);
  color: var(--ink);
  font-size: 14px;
  font-weight: 700;
  text-decoration: none;
  transition:
    color 0.25s,
    gap 0.25s,
    border-color 0.25s;
}
.about-link:hover {
  color: var(--goldd);
  gap: 12px;
  border-color: var(--gold);
}
:global([data-theme='dark'] .about-link:hover) {
  color: var(--gold2);
}

.about-media {
  position: relative;
  border-radius: 26px;
  overflow: hidden;
  border: 1px solid var(--line);
  box-shadow: 0 34px 70px -46px var(--sh);
  aspect-ratio: 4 / 3.4;
}
.about-media::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, transparent 55%, rgb(7 11 22 / 0.55));
  pointer-events: none;
}
.about-media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.9s cubic-bezier(0.22, 1, 0.36, 1);
}
.about-media:hover img {
  transform: scale(1.04);
}
.about-badge {
  position: absolute;
  z-index: 2;
  inset-inline-start: 18px;
  bottom: 18px;
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 16px 22px;
  border-radius: 18px;
  border: 1px solid rgb(255 255 255 / 0.24);
  background: rgb(7 11 22 / 0.62);
  color: #fff;
  backdrop-filter: blur(10px);
  box-shadow: 0 20px 40px -24px rgb(0 0 0 / 0.8);
}
.about-badge strong {
  font-family: var(--font-display);
  font-size: 34px;
  line-height: 1;
  color: var(--gold2);
}
.about-badge span {
  font-size: 12px;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: #d9d0b6;
}

.stats-band {
  background:
    radial-gradient(ellipse 60% 80% at 20% 0%, rgb(217 176 74 / 0.16), transparent 62%),
    linear-gradient(135deg, #0a1428 0%, var(--blk2) 60%, var(--blk) 100%);
  border-block: 1px solid rgb(255 255 255 / 0.06);
}
.stats-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 18px;
  padding-block: clamp(34px, 4.5vw, 54px);
}
.stat {
  position: relative;
  padding-inline: 18px;
  text-align: center;
  color: #f3eedd;
}
.stat + .stat::before {
  content: '';
  position: absolute;
  inset-inline-start: 0;
  top: 12%;
  bottom: 12%;
  width: 1px;
  background: linear-gradient(180deg, transparent, rgb(217 176 74 / 0.5), transparent);
}
.stat strong {
  display: block;
  font-family: var(--font-display);
  font-size: clamp(30px, 3.4vw, 44px);
  line-height: 1.05;
  color: var(--gold2);
}
.stat > span {
  display: block;
  margin-top: 6px;
  font-size: 12.5px;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: #b8af96;
}

.approach-grid {
  display: grid;
  grid-template-columns: minmax(0, 0.92fr) minmax(0, 1.08fr);
  align-items: center;
  gap: clamp(28px, 4.5vw, 60px);
}
.approach-media {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.approach-frame {
  overflow: hidden;
  border-radius: 22px;
  border: 1px solid var(--line);
  background: var(--tint);
  box-shadow: 0 30px 60px -42px var(--sh);
}
.approach-frame img {
  display: block;
  width: 100%;
  aspect-ratio: 16 / 9;
  object-fit: cover;
}
.approach-quote {
  position: relative;
  padding: 18px 22px 18px 54px;
  border-radius: 18px;
  border: 1px solid var(--line);
  background: color-mix(in srgb, var(--gold) 7%, var(--sf));
  color: var(--ink);
}
[dir='rtl'] .approach-quote {
  padding: 18px 54px 18px 22px;
}
.approach-quote p {
  margin: 0;
  font-size: 14.5px;
  line-height: 1.7;
  color: var(--mut);
}
.quote-mark {
  position: absolute;
  inset-inline-start: 18px;
  top: 6px;
  font-family: var(--font-display);
  font-size: 50px;
  line-height: 1;
  color: var(--goldd);
  opacity: 0.75;
}
:global([data-theme='dark'] .quote-mark) {
  color: var(--gold2);
}
[dir='rtl'] .quote-mark {
  inset-inline-start: auto;
  inset-inline-end: 18px;
}
.approach-copy .h2 {
  margin-bottom: 12px;
}
.approach-steps {
  margin: 20px 0 0;
  padding: 0;
  list-style: none;
}
.approach-step {
  display: flex;
  gap: 16px;
  padding: 14px 0;
  border-top: 1px solid var(--line);
}
.approach-step:last-child {
  padding-bottom: 0;
}
.step-num {
  flex: none;
  padding-top: 2px;
  font-family: var(--font-display);
  font-size: 20px;
  font-weight: 700;
  color: var(--goldd);
}
:global([data-theme='dark'] .step-num) {
  color: var(--gold2);
}
.step-body h3 {
  margin: 0 0 5px;
  font-size: 1.05rem;
  color: var(--ink);
}
.step-body p {
  margin: 0;
  color: var(--mut);
  font-size: 14px;
  line-height: 1.65;
}

.section-head {
  max-width: 640px;
  margin-bottom: 34px;
}
.section-head .lead {
  margin-top: 4px;
}
.principles {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  column-gap: clamp(28px, 4vw, 56px);
}
.principle {
  display: flex;
  gap: 18px;
  padding: 24px 0;
  border-top: 1px solid var(--line);
  transition: border-color 0.3s ease;
}
.principle:hover {
  border-color: var(--gold);
}
.principle-tile {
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
.principle:hover .principle-tile {
  transform: translateY(-5px) rotate(-6deg) scale(1.06);
}
.principle-num {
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
[dir='rtl'] .principle-num {
  right: auto;
  left: -6px;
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
    0 12px 22px -10px rgb(0 0 0 / 0.6);
}
.tile-gold {
  background: linear-gradient(135deg, var(--goldd), var(--gold2));
  color: var(--blk);
}
.principle-body h3 {
  margin: 0 0 4px;
  font-size: 19px;
  font-weight: 700;
  line-height: 1.25;
  color: var(--ink);
  transition: color 0.3s ease;
}
.principle:hover .principle-body h3 {
  color: var(--goldd);
}
:global([data-theme='dark'] .principle:hover .principle-body h3) {
  color: var(--gold2);
}
.principle-body p {
  margin: 0;
  color: var(--mut);
  font-size: 14.5px;
  line-height: 1.65;
}

.clients-band {
  display: grid;
  grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
  align-items: center;
  gap: clamp(24px, 4vw, 52px);
  padding: clamp(28px, 4.5vw, 50px);
  border: 1px solid var(--line);
  border-radius: 26px;
  background:
    radial-gradient(
      ellipse 55% 90% at 100% 0%,
      color-mix(in srgb, var(--gold) 12%, transparent),
      transparent 62%
    ),
    linear-gradient(120deg, color-mix(in srgb, var(--gold) 6%, var(--sf)), var(--sf) 60%);
  box-shadow: 0 24px 50px -40px var(--sh);
}
.clients-copy .h2 {
  margin-bottom: 10px;
}
.client-types {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}
.client-chip {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  padding: 11px 16px;
  border: 1px solid var(--line);
  border-radius: 999px;
  background: var(--sf);
  color: var(--ink);
  font-size: 13.5px;
  font-weight: 600;
  box-shadow: 0 10px 22px -20px var(--sh);
  transition:
    border-color 0.25s ease,
    transform 0.25s ease;
}
.client-chip:hover {
  border-color: color-mix(in srgb, var(--gold) 60%, var(--line));
  transform: translateY(-2px);
}
.client-chip svg {
  color: var(--goldd);
}
:global([data-theme='dark'] .client-chip svg) {
  color: var(--gold2);
}

.people-teaser {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  align-items: center;
  gap: clamp(26px, 4vw, 56px);
  padding: clamp(28px, 4vw, 44px);
  border: 1px solid var(--line);
  border-radius: 26px;
  background: linear-gradient(160deg, color-mix(in srgb, var(--gold) 5%, var(--sf)), var(--sf) 60%);
  box-shadow: 0 24px 50px -42px var(--sh);
}
.people-avatars {
  display: flex;
  align-items: center;
}
.avatar {
  width: 76px;
  height: 76px;
  border-radius: 50%;
  object-fit: cover;
  border: 3px solid var(--sf);
  box-shadow: 0 12px 26px -16px var(--sh);
  transition:
    transform 0.3s ease,
    z-index 0.3s;
}
.avatar + .avatar {
  margin-inline-start: -20px;
}
.avatar:hover {
  position: relative;
  z-index: 3;
  transform: translateY(-4px) scale(1.06);
}
.avatar-more {
  display: grid;
  place-items: center;
  background: linear-gradient(145deg, var(--blk2), var(--blk));
  color: var(--gold2);
  font-family: var(--font-display);
  font-size: 20px;
  font-weight: 700;
}
.people-copy .h2 {
  margin-bottom: 10px;
}
.people-copy .lead {
  max-width: 56ch;
}
.people-cta {
  margin-top: 22px;
}

@media (max-width: 1023px) {
  .about-grid,
  .approach-grid,
  .clients-band,
  .people-teaser {
    grid-template-columns: 1fr;
  }
  .about-media {
    order: -1;
    aspect-ratio: 16 / 10;
  }
  .people-avatars {
    justify-content: flex-start;
  }
  .principles {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
@media (max-width: 820px) {
  .stats-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 26px 18px;
  }
  .stat + .stat::before {
    display: none;
  }
}
@media (max-width: 640px) {
  .about-actions {
    gap: 16px;
  }
  .about-badge {
    inset-inline-start: 10px;
    bottom: 10px;
    padding: 8px 10px;
    gap: 1px;
    border-radius: 12px;
  }
  .about-badge strong {
    font-size: 20px;
  }
  .about-badge span {
    font-size: 9px;
    letter-spacing: 0.04em;
  }
  .principles {
    grid-template-columns: 1fr;
  }
  .people-avatars {
    flex-wrap: wrap;
    gap: 0 0;
  }
  .avatar {
    width: 64px;
    height: 64px;
  }
}
</style>
