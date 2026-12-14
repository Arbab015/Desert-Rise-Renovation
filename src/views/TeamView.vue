<script setup>
import { ref, onMounted, onBeforeUnmount, watch } from 'vue'
import AppIcon from '@/components/ui/AppIcon.vue'
import PageHero from '@/components/layout/PageHero.vue'
import CtaBand from '@/components/layout/CtaBand.vue'
import TeamProfileCard from '@/components/team/TeamProfileCard.vue'
import { team } from '@/data/team'
import dubaiTeam from '@/assets/images/Desert Rise Team at Dubai Skyline.png'
import teamWork from '@/assets/images/Desert Rise Renovation Team at Work.png'
import teamPortrait from '@/assets/images/Desert Rise Renovation Team Portrait.png'
import professional from '@/assets/images/Professional Construction Team Portrait.png'
import work1 from '@/assets/images/team at work/aaa.jpeg'
import work2 from '@/assets/images/team at work/aas.jpeg'
import work3 from '@/assets/images/team at work/adv.jpeg'
import work4 from '@/assets/images/team at work/as.jpeg'
import work5 from '@/assets/images/team at work/sdv.jpeg'
import work6 from '@/assets/images/team at work/WhatsApp Image 2026-11-23 at 5.43.06 PM.jpeg'

const stats = ['leads', 'support', 'projects']
const values = [
  { key: 'safety', icon: 'shield' },
  { key: 'craft', icon: 'hammer' },
  { key: 'respect', icon: 'userCheck' },
  { key: 'reliable', icon: 'clock' },
]
const featured = [
  { key: 'crew', image: teamWork },
  { key: 'together', image: professional },
  { key: 'work', image: teamPortrait },
]
const workImages = [work1, work2, work3, work4, work5, work6]
const galleryPhotos = [
  ...featured.map((f) => ({ ...f, captionKey: `pages.team.gallery.${f.key}` })),
  ...workImages.map((image, i) => ({
    key: `work-${i}`,
    image,
    captionKey: 'pages.team.galleryTitle',
  })),
]

const lightbox = ref({ open: false, index: 0 })
function openLightbox(i) {
  lightbox.value = { open: true, index: i }
}
function closeLightbox() {
  lightbox.value.open = false
}
function prevPhoto() {
  lightbox.value.index = (lightbox.value.index - 1 + galleryPhotos.length) % galleryPhotos.length
}
function nextPhoto() {
  lightbox.value.index = (lightbox.value.index + 1) % galleryPhotos.length
}
function onKey(e) {
  if (!lightbox.value.open) return
  if (e.key === 'Escape') closeLightbox()
  else if (e.key === 'ArrowLeft') prevPhoto()
  else if (e.key === 'ArrowRight') nextPhoto()
}

watch(
  () => lightbox.value.open,
  (open) => {
    document.body.style.overflow = open ? 'hidden' : ''
  },
)
onMounted(() => window.addEventListener('keydown', onKey))
onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKey)
  document.body.style.overflow = ''
})
</script>

<template>
  <div>
    <PageHero
      :eyebrow="$t('pages.team.eyebrow')"
      :title="$t('pages.team.title')"
      :lead="$t('pages.team.lead')"
      :image="dubaiTeam"
      :image-alt="$t('pages.team.title')"
      :breadcrumb="[{ label: $t('nav.team') }]"
      variant="service"
    />

    <section class="section team-intro">
      <div class="container-x team-intro-grid">
        <div v-reveal class="team-intro-copy">
          <span class="eyebrow eyebrow-dark mb-5">{{ $t('pages.team.introEyebrow') }}</span>
          <h2 class="h2">{{ $t('pages.team.introTitle') }}</h2>
          <p class="lead">{{ $t('pages.team.introText') }}</p>
        </div>
        <div v-reveal="90" class="team-stats">
          <div
            v-for="(key, i) in stats"
            :key="key"
            class="team-stat"
            :class="{ 'is-first': i === 0 }"
          >
            <strong>{{ $t(`pages.team.stats.${key}.value`) }}</strong>
            <span>{{ $t(`pages.team.stats.${key}.label`) }}</span>
          </div>
        </div>
      </div>
    </section>

    <section class="section team-members">
      <div class="container-x">
        <div v-reveal class="section-head members-head">
          <span class="eyebrow eyebrow-dark mb-4">{{ $t('pages.team.membersEyebrow') }}</span>
          <h2 class="h2">{{ $t('pages.team.membersTitle') }}</h2>
          <p class="lead">{{ $t('pages.team.membersLead') }}</p>
        </div>

        <div class="members-grid">
          <div
            v-for="(m, i) in team"
            :key="m.id"
            v-reveal="i * 80"
            class="member-cell"
            :class="{ 'member-featured': i === 0 }"
          >
            <TeamProfileCard :member="m" :featured="i === 0" />
          </div>
        </div>
      </div>
    </section>

    <section class="section team-gallery">
      <div class="container-x">
        <div v-reveal class="section-head">
          <span class="eyebrow eyebrow-dark mb-4">{{ $t('pages.team.galleryEyebrow') }}</span>
          <h2 class="h2">{{ $t('pages.team.galleryTitle') }}</h2>
          <p class="lead">{{ $t('pages.team.galleryLead') }}</p>
        </div>

        <div class="gallery-grid">
          <button
            v-for="(photo, i) in galleryPhotos"
            :key="photo.key"
            v-reveal="i * 55"
            type="button"
            class="gallery-item"
            :aria-label="$t(photo.captionKey)"
            @click="openLightbox(i)"
          >
            <img :src="photo.image" :alt="$t(photo.captionKey)" loading="lazy" />
            <span class="g-caption">
              <span class="g-dot" aria-hidden="true" />
              {{ $t(photo.captionKey) }}
            </span>
            <span class="g-zoom" aria-hidden="true"><AppIcon name="plus" :size="18" /></span>
          </button>
        </div>
      </div>
    </section>

    <section class="section team-values">
      <div class="container-x">
        <div v-reveal class="section-head">
          <span class="eyebrow eyebrow-dark mb-4">{{ $t('pages.team.valuesEyebrow') }}</span>
          <h2 class="h2">{{ $t('pages.team.valuesTitle') }}</h2>
        </div>
        <div class="values-grid">
          <article v-for="(v, i) in values" :key="v.key" v-reveal="i * 70" class="value-card">
            <span class="value-icon"><AppIcon :name="v.icon" :size="22" /></span>
            <h3>{{ $t(`pages.team.values.${v.key}.title`) }}</h3>
            <p>{{ $t(`pages.team.values.${v.key}.desc`) }}</p>
          </article>
        </div>
      </div>
    </section>

    <CtaBand
      :title="$t('pages.team.ctaTitle')"
      :text="$t('pages.team.ctaText')"
      :button-label="$t('pages.team.ctaButton')"
      to="/contact"
      :secondary-label="$t('nav.about')"
      secondary-to="/about"
    />

    <Teleport to="body">
      <div
        v-if="lightbox.open"
        class="lightbox"
        role="dialog"
        aria-modal="true"
        :aria-label="$t('pages.team.galleryTitle')"
        @click.self="closeLightbox"
      >
        <button
          type="button"
          class="lb-btn lb-close"
          :aria-label="$t('common.close')"
          @click="closeLightbox"
        >
          <AppIcon name="close" :size="22" />
        </button>
        <button
          type="button"
          class="lb-btn lb-prev"
          :aria-label="$t('common.previous')"
          @click.stop="prevPhoto"
        >
          <AppIcon name="prev" :size="22" />
        </button>
        <img
          class="lb-img"
          :src="galleryPhotos[lightbox.index].image"
          :alt="$t(galleryPhotos[lightbox.index].captionKey)"
        />
        <span class="lb-caption">{{ $t(galleryPhotos[lightbox.index].captionKey) }}</span>
        <button
          type="button"
          class="lb-btn lb-next"
          :aria-label="$t('common.next')"
          @click.stop="nextPhoto"
        >
          <AppIcon name="next" :size="22" />
        </button>
        <span class="lb-count">{{ lightbox.index + 1 }} / {{ galleryPhotos.length }}</span>
      </div>
    </Teleport>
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

.team-intro,
.team-members,
.team-gallery,
.team-values {
  padding-block: clamp(32px, 4vw, 60px);
}

.team-intro-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.3fr) minmax(0, 0.7fr);
  align-items: center;
  gap: clamp(28px, 4vw, 56px);
}
.team-intro-copy .h2 {
  margin-bottom: 14px;
}
.team-stats {
  display: grid;
  gap: 14px;
}
.team-stat {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 18px;
  padding: 20px 24px;
  border: 1px solid var(--line);
  border-radius: 18px;
  background: linear-gradient(120deg, color-mix(in srgb, var(--gold) 8%, var(--sf)), var(--sf) 70%);
  box-shadow: 0 14px 30px -26px var(--sh);
}
.team-stat strong {
  font-family: var(--font-display);
  font-size: clamp(28px, 3vw, 38px);
  line-height: 1;
  color: var(--goldd);
}
:global([data-theme='dark'] .team-stat strong) {
  color: var(--gold2);
}
.team-stat span {
  font-size: 12.5px;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--mut);
  text-align: end;
}

.members-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 20px;
}
.member-cell {
  display: flex;
  min-width: 0;
}
.member-cell > * {
  width: 100%;
}
.member-featured {
  grid-column: 1 / -1;
}

.section-head {
  max-width: 640px;
  margin-bottom: 30px;
}

.gallery-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 18px;
}
.gallery-item {
  position: relative;
  display: block;
  overflow: hidden;
  aspect-ratio: 4 / 3;
  width: 100%;
  padding: 0;
  border: 1px solid var(--line);
  border-radius: 18px;
  background: var(--alt);
  box-shadow: 0 20px 44px -34px var(--sh);
  cursor: zoom-in;
}
.gallery-item img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 30%;
  transition: transform 0.7s cubic-bezier(0.22, 1, 0.36, 1);
}
.gallery-item::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, transparent 48%, rgb(7 11 22 / 0.7));
  pointer-events: none;
}
.gallery-item:hover img {
  transform: scale(1.07);
}
.gallery-item:focus-visible {
  outline: 2px solid var(--gold);
  outline-offset: 3px;
}
.g-caption {
  position: absolute;
  z-index: 2;
  inset-inline: 14px;
  bottom: 13px;
  display: flex;
  align-items: center;
  gap: 8px;
  color: #fff;
  font-size: 12.5px;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-align: start;
  text-transform: uppercase;
}
.g-dot {
  flex: none;
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--gold2);
  box-shadow: 0 0 0 4px rgb(217 176 74 / 0.25);
}
.g-zoom {
  position: absolute;
  z-index: 2;
  inset-inline-end: 11px;
  top: 11px;
  display: grid;
  place-items: center;
  width: 34px;
  height: 34px;
  border-radius: 10px;
  color: var(--blk);
  background: linear-gradient(145deg, var(--gold2), var(--gold));
  opacity: 0;
  transform: translateY(6px);
  transition:
    opacity 0.3s ease,
    transform 0.3s ease;
}
.gallery-item:hover .g-zoom,
.gallery-item:focus-visible .g-zoom {
  opacity: 1;
  transform: none;
}

.lightbox {
  position: fixed;
  inset: 0;
  z-index: 2000;
  display: grid;
  place-items: center;
  padding: clamp(16px, 4vw, 48px);
  background: rgb(7 11 22 / 0.9);
  backdrop-filter: blur(8px);
  animation: lb-fade 0.25s ease;
}
.lb-img {
  width: auto;
  height: auto;
  max-width: min(92vw, 1100px);
  max-height: 82vh;
  object-fit: contain;
  border-radius: 16px;
  border: 1px solid rgb(255 255 255 / 0.16);
  box-shadow: 0 40px 90px -30px rgb(0 0 0 / 0.8);
}
.lb-btn {
  display: grid;
  place-items: center;
  width: 48px;
  height: 48px;
  border-radius: 50%;
  border: 1px solid rgb(255 255 255 / 0.25);
  background: rgb(255 255 255 / 0.08);
  color: #fff;
  cursor: pointer;
  transition:
    background-color 0.25s,
    border-color 0.25s,
    transform 0.25s;
}
.lb-btn:hover {
  border-color: var(--gold2);
  background: rgb(255 255 255 / 0.18);
}
.lb-close {
  position: fixed;
  top: 18px;
  inset-inline-end: 18px;
  z-index: 2;
}
.lb-prev {
  position: fixed;
  inset-inline-start: clamp(8px, 2vw, 30px);
  top: 50%;
  transform: translateY(-50%);
}
.lb-next {
  position: fixed;
  inset-inline-end: clamp(8px, 2vw, 30px);
  top: 50%;
  transform: translateY(-50%);
}
.lb-prev:hover,
.lb-next:hover {
  transform: translateY(-50%) scale(1.06);
}
.lb-caption {
  position: fixed;
  left: 50%;
  bottom: 62px;
  z-index: 2;
  max-width: calc(100vw - 32px);
  transform: translateX(-50%);
  padding: 8px 18px;
  border-radius: 999px;
  background: rgb(7 11 22 / 0.55);
  color: #fff;
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-align: center;
  text-transform: uppercase;
}
.lb-count {
  position: fixed;
  left: 50%;
  bottom: 20px;
  z-index: 2;
  transform: translateX(-50%);
  padding: 6px 14px;
  border-radius: 999px;
  background: rgb(255 255 255 / 0.1);
  color: #e8e0c8;
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 0.04em;
}
@keyframes lb-fade {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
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
  background: linear-gradient(
    180deg,
    color-mix(in srgb, var(--gold) 6%, var(--sf)) 0%,
    var(--sf) 150px
  );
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

@media (max-width: 1100px) {
  .members-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .values-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
@media (max-width: 860px) {
  .team-intro-grid {
    grid-template-columns: 1fr;
  }
  .gallery-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 14px;
  }
}
@media (max-width: 640px) {
  .members-grid {
    grid-template-columns: 1fr;
    gap: 16px;
  }
  .gallery-grid {
    gap: 12px;
  }
  .gallery-item {
    border-radius: 12px;
  }
  .g-caption {
    inset-inline: 10px;
    bottom: 9px;
    gap: 6px;
    font-size: 11px;
  }
  .g-zoom {
    top: 8px;
    inset-inline-end: 8px;
    width: 28px;
    height: 28px;
  }
  .values-grid {
    grid-template-columns: 1fr;
  }
  .team-stat span {
    text-align: start;
  }
}
@media (max-width: 520px) {
  .lb-btn {
    width: 42px;
    height: 42px;
  }
  .lb-caption {
    bottom: 58px;
    font-size: 11.5px;
  }
}
</style>
