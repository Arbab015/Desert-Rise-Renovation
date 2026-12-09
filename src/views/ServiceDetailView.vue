<script setup>
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute, RouterLink } from 'vue-router'
import AppIcon from '@/components/ui/AppIcon.vue'
import { services } from '@/data/services'
import { useServicesState } from '@/composables/useServicesState'

const route = useRoute()
const { selectedService } = useServicesState()

const service = computed(() => services.find((s) => s.id === route.params.id))
const images = computed(() => {
  if (!service.value) return []
  if (Array.isArray(service.value.images) && service.value.images.length) return service.value.images
  return service.value.image ? [service.value.image] : []
})

const current = ref(0)
const lightbox = ref(false)

watch(
  () => route.params.id,
  () => {
    current.value = 0
    lightbox.value = false
  },
)

function next() {
  if (images.value.length < 2) return
  current.value = (current.value + 1) % images.value.length
}
function prev() {
  if (images.value.length < 2) return
  current.value = (current.value - 1 + images.value.length) % images.value.length
}
function openLightbox(i) {
  current.value = i
  lightbox.value = true
}
function closeLightbox() {
  lightbox.value = false
}
function onKey(e) {
  if (!lightbox.value) return
  if (e.key === 'Escape') closeLightbox()
  if (e.key === 'ArrowRight') next()
  if (e.key === 'ArrowLeft') prev()
}
function quoteFor(s) {
  selectedService.value = s?.id || service.value?.id || ''
}

onMounted(() => window.addEventListener('keydown', onKey))
onBeforeUnmount(() => window.removeEventListener('keydown', onKey))
</script>

<template>
  <section v-if="service" class="detail">
    <div class="hero" :style="service.image ? { '--hero-img': `url(${service.image})` } : null">
      <div class="hero-overlay" />
      <div class="container-x hero-inner">
        <p class="crumb">
          <RouterLink to="/">{{ $t('nav.home') }}</RouterLink>
          <span>/</span>
          <RouterLink to="/#services">{{ $t('nav.services') }}</RouterLink>
          <span>/</span>
          <span>{{ $t(`services.items.${service.id}.name`) }}</span>
        </p>
        <h1>{{ $t(`services.items.${service.id}.name`) }}</h1>
        <p class="hero-lead">{{ $t(`services.items.${service.id}.detailLead`) }}</p>
        <RouterLink
          :to="{ path: '/', hash: '#contact' }"
          class="btn btn-gold"
          @click="quoteFor(service)"
        >
          {{ $t('services.getQuote') }}
        </RouterLink>
      </div>
    </div>

    <div class="container-x content">
      <nav class="service-tabs" :aria-label="$t('nav.services')">
        <RouterLink
          v-for="s in services"
          :key="s.id"
          :to="`/services/${s.id}`"
          class="service-tab"
          :class="{ active: s.id === service.id }"
        >
          <AppIcon :name="s.icon" :size="15" />
          <span>{{ $t(`services.items.${s.id}.name`) }}</span>
        </RouterLink>
      </nav>

      <div class="main">
        <div class="media-slider">
          <div class="media-frame">
            <button
              v-if="images.length"
              class="media-main-btn"
              type="button"
              :aria-label="$t('services.detail.preview')"
              @click="openLightbox(current)"
            >
              <img
                :src="images[current]"
                :alt="$t(`services.items.${service.id}.name`)"
                class="media-main"
              />
              <span class="media-zoom"><AppIcon name="plus" :size="18" /></span>
            </button>
            <div v-else class="img-fallback"><AppIcon :name="service.icon" :size="96" /></div>

            <template v-if="images.length > 1">
              <button class="media-nav prev" type="button" aria-label="Previous image" @click.stop="prev">
                <AppIcon name="prev" :size="20" />
              </button>
              <button class="media-nav next" type="button" aria-label="Next image" @click.stop="next">
                <AppIcon name="next" :size="20" />
              </button>
              <span class="media-count">{{ current + 1 }} / {{ images.length }}</span>
            </template>
          </div>

          <div v-if="images.length > 1" class="thumbs">
            <button
              v-for="(img, i) in images"
              :key="img + i"
              class="thumb"
              :class="{ active: i === current }"
              type="button"
              :aria-label="`Image ${i + 1}`"
              @click="current = i"
            >
              <img :src="img" :alt="''" loading="lazy" />
            </button>
          </div>
        </div>

        <div class="section-head">
          <span class="section-mark" />
          <h2>{{ $t('services.detail.about') }}</h2>
        </div>
        <p class="body">{{ $t(`services.items.${service.id}.detailBody`) }}</p>

        <div class="details-grid">
          <article class="detail-card">
            <span class="detail-icon"><AppIcon name="sparkle" :size="22" /></span>
            <h3>{{ $t('services.detail.moreTitle') }}</h3>
            <p>{{ $t(`services.items.${service.id}.detailMore1`) }}</p>
          </article>
          <article class="detail-card">
            <span class="detail-icon"><AppIcon name="chat" :size="22" /></span>
            <h3>{{ $t('services.detail.workTitle') }}</h3>
            <p>{{ $t(`services.items.${service.id}.detailMore2`) }}</p>
          </article>
        </div>

        <div class="promise">
          <span class="promise-icon"><AppIcon name="check" :size="24" /></span>
          <div>
            <h3>{{ $t('services.detail.promiseTitle') }}</h3>
            <p>{{ $t('services.detail.promise') }}</p>
          </div>
        </div>

        <h3 class="includes-title">{{ $t('services.detail.includes') }}</h3>
        <ul class="includes">
          <li v-for="n in 4" :key="n">
            <span class="dot"><AppIcon name="check" :size="14" /></span>
            {{ $t(`services.items.${service.id}.inc${n}`) }}
          </li>
        </ul>

        <div class="cta-box">
          <div>
            <h3>{{ $t('services.detail.ctaTitle') }}</h3>
            <p>{{ $t('services.detail.ctaDesc') }}</p>
          </div>
          <RouterLink
            :to="{ path: '/', hash: '#contact' }"
            class="btn btn-gold"
            @click="quoteFor(service)"
            >{{ $t('services.getQuote') }}</RouterLink
          >
        </div>
      </div>
    </div>

    <Teleport to="body">
      <div v-if="lightbox" class="lightbox" role="dialog" aria-modal="true" @click.self="closeLightbox">
        <button class="lightbox-close" type="button" aria-label="Close preview" @click="closeLightbox">
          <AppIcon name="close" :size="24" />
        </button>
        <button
          v-if="images.length > 1"
          class="lightbox-nav prev"
          type="button"
          aria-label="Previous image"
          @click="prev"
        >
          <AppIcon name="prev" :size="26" />
        </button>
        <figure class="lightbox-figure">
          <img :src="images[current]" :alt="$t(`services.items.${service.id}.name`)" class="lightbox-img" />
          <figcaption v-if="images.length > 1" class="lightbox-cap">{{ current + 1 }} / {{ images.length }}</figcaption>
        </figure>
        <button
          v-if="images.length > 1"
          class="lightbox-nav next"
          type="button"
          aria-label="Next image"
          @click="next"
        >
          <AppIcon name="next" :size="26" />
        </button>
      </div>
    </Teleport>
  </section>

  <section v-else class="container-x py-24 text-center">
    <h1 class="h2">{{ $t('services.detail.notFound') }}</h1>
    <RouterLink to="/#services" class="btn btn-gold mt-4">{{ $t('nav.services') }}</RouterLink>
  </section>
</template>

<style scoped>
.detail {
  padding-bottom: 64px;
}
.hero {
  position: relative;
  padding: 120px 0 72px;
  background: linear-gradient(135deg, var(--blk), var(--blk2));
  color: #fff;
  overflow: hidden;
}
.hero::before {
  content: '';
  position: absolute;
  inset: 0;
  background-image: var(--hero-img);
  background-size: cover;
  background-position: center;
  opacity: 0.22;
}
.hero-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgb(7 11 22 / 0.35), rgb(7 11 22 / 0.75));
}
.hero-inner {
  position: relative;
}
.crumb {
  display: flex;
  gap: 8px;
  font-size: 14px;
  color: #d4c9a8;
  margin-bottom: 16px;
  flex-wrap: wrap;
}
.crumb a {
  color: var(--gold2);
  text-decoration: none;
}
h1 {
  font-size: clamp(34px, 5vw, 56px);
  font-weight: 700;
  margin-bottom: 14px;
}
.hero-lead {
  max-width: 680px;
  font-size: 18px;
  line-height: 1.7;
  color: #e7dec8;
  margin-bottom: 28px;
}
.content {
  padding-top: 34px;
}
.service-tabs {
  display: flex;
  gap: 10px;
  overflow-x: auto;
  padding: 4px 2px 14px;
  margin-bottom: 26px;
  scrollbar-width: thin;
  scrollbar-color: color-mix(in srgb, var(--gold) 55%, var(--line)) transparent;
}
.service-tabs::-webkit-scrollbar {
  height: 6px;
}
.service-tabs::-webkit-scrollbar-thumb {
  background: color-mix(in srgb, var(--gold) 55%, var(--line));
  border-radius: 999px;
}
.service-tab {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  flex: 0 0 auto;
  padding: 11px 16px;
  border: 1px solid var(--line);
  border-radius: 999px;
  background: var(--sf);
  color: var(--ink);
  font-size: 13px;
  font-weight: 600;
  text-decoration: none;
  white-space: nowrap;
  transition: border-color 0.25s ease, background 0.25s ease, color 0.25s ease, transform 0.25s ease;
}
.service-tab:hover {
  transform: translateY(-1px);
  border-color: color-mix(in srgb, var(--gold) 55%, var(--line));
  color: var(--gold-dark);
}
.service-tab.active {
  background: linear-gradient(135deg, var(--goldd), var(--gold2));
  border-color: transparent;
  color: #1a1407;
  box-shadow: 0 10px 24px -16px rgba(176, 132, 36, 0.8);
}
.main {
  max-width: 1120px;
}
.media-slider {
  margin-bottom: 30px;
}
.media-frame {
  position: relative;
  overflow: hidden;
  border-radius: 20px;
  background: var(--alt);
  border: 1px solid var(--line);
}
.media-main-btn {
  display: block;
  width: 100%;
  padding: 0;
  margin: 0;
  border: 0;
  background: transparent;
  cursor: zoom-in;
  position: relative;
}
.media-main {
  width: 100%;
  height: min(62vw, 560px);
  min-height: 320px;
  object-fit: cover;
  display: block;
}
.media-zoom {
  position: absolute;
  right: 16px;
  bottom: 16px;
  display: grid;
  place-items: center;
  width: 42px;
  height: 42px;
  border-radius: 12px;
  background: rgba(15, 15, 15, 0.45);
  color: #fff;
  backdrop-filter: blur(6px);
  transition: transform 0.25s ease, background 0.25s ease;
}
.media-main-btn:hover .media-zoom {
  transform: scale(1.05);
  background: rgba(15, 15, 15, 0.62);
}
.media-nav {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  display: grid;
  place-items: center;
  width: 46px;
  height: 46px;
  border: 0;
  border-radius: 14px;
  background: rgba(255, 255, 255, 0.9);
  color: #1a1407;
  box-shadow: 0 10px 24px -14px rgba(0, 0, 0, 0.55);
  cursor: pointer;
  transition: transform 0.25s ease, background 0.25s ease;
  z-index: 2;
}
.media-nav:hover {
  transform: translateY(-50%) scale(1.04);
  background: #fff;
}
.media-nav.prev { left: 14px; }
.media-nav.next { right: 14px; }
.media-count {
  position: absolute;
  left: 16px;
  bottom: 16px;
  padding: 7px 12px;
  border-radius: 999px;
  background: rgba(15, 15, 15, 0.48);
  color: #fff;
  font-size: 12px;
  font-weight: 700;
  backdrop-filter: blur(6px);
  z-index: 2;
}
.img-fallback {
  height: 380px;
  display: grid;
  place-items: center;
  color: var(--gold-dark);
}
.thumbs {
  display: flex;
  gap: 10px;
  overflow-x: auto;
  padding: 12px 2px 2px;
}
.thumb {
  flex: 0 0 88px;
  width: 88px;
  height: 64px;
  padding: 0;
  border: 2px solid transparent;
  border-radius: 12px;
  overflow: hidden;
  background: var(--alt);
  cursor: pointer;
  opacity: 0.6;
  transition: opacity 0.25s ease, border-color 0.25s ease, transform 0.25s ease;
}
.thumb img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}
.thumb:hover {
  opacity: 0.9;
}
.thumb.active {
  opacity: 1;
  border-color: var(--gold);
  transform: translateY(-1px);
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
.main h2 {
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
.details-grid {
  display: grid;
  gap: 16px;
  margin-bottom: 28px;
}
@media (min-width: 720px) {
  .details-grid {
    grid-template-columns: 1fr 1fr;
  }
}
.detail-card {
  padding: 24px;
  border: 1px solid var(--line);
  border-radius: 18px;
  background: var(--sf);
}
.detail-icon {
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  margin-bottom: 14px;
  border-radius: 12px;
  background: linear-gradient(135deg, var(--goldd), var(--gold2));
  color: var(--blk);
}
.detail-card h3 {
  font-size: 18px;
  margin-bottom: 8px;
}
.detail-card p {
  margin: 0;
  font-size: 15px;
  line-height: 1.8;
  color: var(--mut);
}
.promise {
  display: flex;
  gap: 16px;
  align-items: flex-start;
  padding: 24px;
  margin-bottom: 32px;
  border: 1px solid var(--line);
  border-radius: 18px;
  background: var(--alt);
}
.promise-icon {
  display: grid;
  place-items: center;
  flex: none;
  width: 46px;
  height: 46px;
  border-radius: 50%;
  background: linear-gradient(135deg, var(--goldd), var(--gold2));
  color: var(--blk);
}
.promise h3 {
  margin-bottom: 6px;
}
.promise p {
  margin: 0;
  line-height: 1.75;
  color: var(--mut);
}
.main h3 {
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
.cta-box {
  display: flex;
  gap: 20px;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  padding: 28px;
  border-radius: 18px;
  background: linear-gradient(135deg, var(--blk), var(--blk2));
  color: #fff;
}
.cta-box h3 {
  color: #fff;
  margin-bottom: 4px;
}
.cta-box p {
  color: #cfc6ad;
  margin: 0;
}
.lightbox {
  position: fixed;
  inset: 0;
  z-index: 1200;
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  align-items: center;
  gap: 18px;
  padding: 24px;
  background: rgba(10, 10, 10, 0.88);
}
.lightbox-figure {
  margin: 0;
  min-width: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
}
.lightbox-img {
  max-width: min(100%, 1200px);
  max-height: calc(100vh - 120px);
  width: auto;
  height: auto;
  object-fit: contain;
  border-radius: 12px;
  display: block;
}
.lightbox-cap {
  color: #ddd;
  font-size: 13px;
  font-weight: 600;
}
.lightbox-close {
  position: absolute;
  top: 16px;
  right: 16px;
  display: grid;
  place-items: center;
  width: 46px;
  height: 46px;
  border: 0;
  border-radius: 14px;
  background: rgba(255, 255, 255, 0.12);
  color: #fff;
  cursor: pointer;
}
.lightbox-close:hover,
.lightbox-nav:hover {
  background: rgba(255, 255, 255, 0.2);
}
.lightbox-nav {
  display: grid;
  place-items: center;
  width: 48px;
  height: 48px;
  border: 0;
  border-radius: 14px;
  background: rgba(255, 255, 255, 0.12);
  color: #fff;
  cursor: pointer;
}
@media (max-width: 720px) {
  .media-main {
    height: 58vw;
    min-height: 240px;
  }
  .media-nav {
    width: 40px;
    height: 40px;
  }
  .lightbox {
    grid-template-columns: 1fr 1fr;
    grid-template-areas: "fig fig" "prev next";
    align-content: center;
    padding: 64px 16px 20px;
    gap: 12px;
  }
  .lightbox-figure { grid-area: fig; }
  .lightbox-nav.prev { grid-area: prev; justify-self: end; }
  .lightbox-nav.next { grid-area: next; justify-self: start; }
  .lightbox-img { max-height: calc(100vh - 190px); }
}
@media (max-width: 640px) {
  .service-tab { padding: 10px 14px; font-size: 12.5px; }
  .thumb { flex-basis: 72px; width: 72px; height: 54px; }
}
</style>
