<script setup>
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute, RouterLink } from 'vue-router'
import { useI18n } from 'vue-i18n'
import AppIcon from '@/components/ui/AppIcon.vue'
import PageHero from '@/components/layout/PageHero.vue'
import { services } from '@/data/services'
import { serviceExtras, sharedContent } from '@/data/serviceContent'
import { useServicesState } from '@/composables/useServicesState'
import { EMAIL, PHONE_MOBILE, PHONE_MOBILE_LABEL, whatsappLink } from '@/constants/site'

const route = useRoute()
const { locale, t } = useI18n()
const { selectedService } = useServicesState()

const service = computed(() => services.find((s) => s.id === route.params.id))
const others = computed(() => services.filter((s) => s.id !== route.params.id))
const images = computed(() => {
  if (!service.value) return []
  if (Array.isArray(service.value.images) && service.value.images.length)
    return service.value.images
  return service.value.image ? [service.value.image] : []
})
const serviceName = computed(() =>
  service.value ? t(`services.items.${service.value.id}.name`) : '',
)
const content = computed(() => sharedContent[locale.value === 'ar' ? 'ar' : 'en'])
const extras = computed(() => {
  const base = service.value ? serviceExtras[service.value.id] : null
  const lang = locale.value === 'ar' ? 'ar' : 'en'
  return base?.[lang] || { solutions: [], benefits: [] }
})
const whyImage = computed(() => {
  const imgs = images.value
  return imgs[1] || imgs[0] || service.value?.image || ''
})
const processSteps = computed(() => {
  const icons = ['chat', 'receipt', 'wrench', 'sparkle']
  return [1, 2, 3, 4].map((n, i) => ({
    n,
    icon: icons[i],
    title: t(`process.steps.s${n}.title`),
    desc: t(`process.steps.s${n}.desc`),
  }))
})
function fill(str) {
  return (str || '').replaceAll('{service}', serviceName.value)
}
const trackStyle = computed(() => ({
  transform: `translateX(${locale.value === 'ar' ? current.value * 100 : -current.value * 100}%)`,
}))

const current = ref(0)
const lightbox = ref(false)
const touchStartX = ref(0)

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
function goTo(i) {
  current.value = i
}
function openLightbox(i = current.value) {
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
function onTouchStart(e) {
  touchStartX.value = e.changedTouches[0].clientX
}
function onTouchEnd(e) {
  const dx = e.changedTouches[0].clientX - touchStartX.value
  if (Math.abs(dx) < 40) return
  if (dx < 0) next()
  else prev()
}
function quoteFor(s) {
  selectedService.value = s?.id || service.value?.id || ''
}

watch(lightbox, (v) => {
  document.body.style.overflow = v ? 'hidden' : ''
})

onMounted(() => window.addEventListener('keydown', onKey))
onBeforeUnmount(() => {
  document.body.style.overflow = ''
  window.removeEventListener('keydown', onKey)
})
</script>

<template>
  <section v-if="service" class="detail">
    <PageHero
      variant="service"
      :eyebrow="$t('nav.services')"
      :title="$t(`services.items.${service.id}.name`)"
      :lead="$t(`services.items.${service.id}.detailLead`)"
      :image="service.image || ''"
      :image-alt="$t(`services.items.${service.id}.name`)"
      :breadcrumb="[
        { label: $t('nav.services'), to: '/#services' },
        { label: $t(`services.items.${service.id}.name`) },
      ]"
    />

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

      <div class="layout">
        <div class="main">
          <div class="media-slider">
            <div
              class="media-frame"
              @touchstart.passive="onTouchStart"
              @touchend.passive="onTouchEnd"
            >
              <div v-if="images.length" class="media-viewport">
                <div class="media-track" :style="trackStyle">
                  <button
                    v-for="(img, i) in images"
                    :key="img + i"
                    class="media-slide"
                    type="button"
                    :aria-label="$t('services.detail.preview')"
                    @click="openLightbox(i)"
                  >
                    <img
                      :src="img"
                      :alt="$t(`services.items.${service.id}.name`)"
                      class="media-main"
                      :loading="i === 0 ? 'eager' : 'lazy'"
                      draggable="false"
                    />
                  </button>
                </div>
                <span class="media-zoom" aria-hidden="true"
                  ><AppIcon name="plus" :size="18"
                /></span>
              </div>
              <div v-else class="img-fallback"><AppIcon :name="service.icon" :size="96" /></div>

              <template v-if="images.length > 1">
                <button
                  class="media-nav prev"
                  type="button"
                  :aria-label="$t('reviews.prev')"
                  @click="prev"
                >
                  <AppIcon name="prev" :size="20" />
                </button>
                <button
                  class="media-nav next"
                  type="button"
                  :aria-label="$t('reviews.next')"
                  @click="next"
                >
                  <AppIcon name="next" :size="20" />
                </button>
              </template>
            </div>

            <div v-if="images.length > 1" class="media-dots" aria-label="Image navigation">
              <button
                v-for="(img, i) in images"
                :key="'dot-' + i"
                class="media-dot"
                :class="{ active: i === current }"
                type="button"
                :aria-label="`Image ${i + 1}`"
                :aria-current="i === current ? 'true' : undefined"
                @click="goTo(i)"
              />
            </div>
          </div>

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

          <section class="block why-block">
            <div class="why-media" :class="{ 'no-photo': !whyImage }">
              <img v-if="whyImage" :src="whyImage" :alt="serviceName" loading="lazy" />
              <span v-else class="why-media-icon"><AppIcon :name="service.icon" :size="96" /></span>
              <span class="why-badge">
                <strong>{{ content.badgeValue }}</strong>
                <span>{{ content.badgeLabel }}</span>
              </span>
            </div>
            <div class="why-copy">
              <div class="section-head">
                <span class="section-mark" />
                <h2>{{ fill(content.whyTitle) }}</h2>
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

          <section class="block">
            <div class="section-head">
              <span class="section-mark" />
              <h2>{{ fill(content.solutionsTitle) }}</h2>
            </div>
            <p class="body">{{ fill(content.solutionsLead) }}</p>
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
              <h2>{{ fill(content.benefitsTitle) }}</h2>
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

          <section class="block">
            <div class="section-head">
              <span class="section-mark" />
              <h2>{{ content.processTitle }}</h2>
            </div>
            <p class="body">{{ content.processLead }}</p>
            <ol class="process-list">
              <li v-for="p in processSteps" :key="p.n" class="process-step">
                <span class="process-num">{{ String(p.n).padStart(2, '0') }}</span>
                <span class="process-icon"><AppIcon :name="p.icon" :size="20" /></span>
                <h3>{{ p.title }}</h3>
                <p>{{ p.desc }}</p>
              </li>
            </ol>
          </section>

          <section class="block">
            <div class="section-head">
              <span class="section-mark" />
              <h2>{{ content.faqTitle }}</h2>
            </div>
            <div class="faq-list">
              <details v-for="(f, i) in content.faq" :key="f.q" class="faq-item" :open="i === 0">
                <summary>
                  <span>{{ fill(f.q) }}</span>
                  <span class="faq-icon"><AppIcon name="plus" :size="18" /></span>
                </summary>
                <p>{{ fill(f.a) }}</p>
              </details>
            </div>
          </section>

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

        <aside class="side">
          <div class="side-card side-services">
            <div class="side-head">
              <h4>{{ $t('services.detail.other') }}</h4>
              <span class="side-count">{{ others.length }}</span>
            </div>
            <nav class="side-links" :aria-label="$t('services.detail.other')">
              <RouterLink
                v-for="s in others"
                :key="s.id"
                :to="`/services/${s.id}`"
                class="side-link"
              >
                <span class="side-link-icon"><AppIcon :name="s.icon" :size="16" /></span>
                <span class="side-link-text">{{ $t(`services.items.${s.id}.name`) }}</span>
                <AppIcon name="arrow" :size="14" class="side-link-arrow flip-rtl" />
              </RouterLink>
            </nav>
          </div>

          <div class="side-card side-contact">
            <p class="side-contact-kicker">{{ $t('contact.eyebrow') }}</p>
            <h4>{{ $t('services.detail.ctaTitle') }}</h4>
            <p class="side-contact-text">{{ $t('services.detail.ctaDesc') }}</p>
            <div class="side-contact-actions">
              <a class="side-contact-btn" :href="`tel:${PHONE_MOBILE}`">
                <span class="side-contact-btn-icon"><AppIcon name="phone" :size="18" /></span>
                <span>
                  <small>{{ $t('contact.phoneLabel') }}</small>
                  <strong>{{ PHONE_MOBILE_LABEL }}</strong>
                </span>
              </a>
              <a class="side-contact-btn" :href="whatsappLink()" target="_blank" rel="noopener">
                <span class="side-contact-btn-icon wa"><AppIcon name="whatsapp" :size="19" /></span>
                <span>
                  <small>{{ $t('footer.whatsapp') }}</small>
                  <strong dir="ltr">{{ PHONE_MOBILE_LABEL }}</strong>
                </span>
              </a>
              <a class="side-contact-btn" :href="`mailto:${EMAIL}`">
                <span class="side-contact-btn-icon mail"><AppIcon name="mail" :size="18" /></span>
                <span>
                  <small>{{ $t('contact.email') }}</small>
                  <strong>{{ EMAIL }}</strong>
                </span>
              </a>
            </div>
            <RouterLink
              :to="{ path: '/', hash: '#contact' }"
              class="btn btn-gold side-quote-btn"
              @click="quoteFor(service)"
            >
              {{ $t('services.getQuote') }}
            </RouterLink>
          </div>
        </aside>
      </div>
    </div>

    <Teleport to="body">
      <div
        v-if="lightbox"
        class="lightbox"
        role="dialog"
        aria-modal="true"
        @click.self="closeLightbox"
      >
        <button
          class="lightbox-close"
          type="button"
          aria-label="Close preview"
          @click="closeLightbox"
        >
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
          <img
            :src="images[current]"
            :alt="$t(`services.items.${service.id}.name`)"
            class="lightbox-img"
          />
          <figcaption v-if="images.length > 1" class="lightbox-cap">
            {{ current + 1 }} / {{ images.length }}
          </figcaption>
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
.content {
  padding-top: 34px;
}
.service-tabs {
  display: none;
  gap: 10px;
  overflow-x: auto;
  padding: 4px 2px 14px;
  margin-bottom: 22px;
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
  transition:
    border-color 0.25s ease,
    background 0.25s ease,
    color 0.25s ease,
    transform 0.25s ease;
}
.service-tab:hover {
  transform: translateY(-1px);
  border-color: color-mix(in srgb, var(--gold) 55%, var(--line));
  color: var(--goldd);
}
.service-tab.active {
  background: linear-gradient(135deg, var(--goldd), var(--gold2));
  border-color: transparent;
  color: #1a1407;
  box-shadow: 0 10px 24px -16px rgba(176, 132, 36, 0.8);
}
.layout {
  display: grid;
  gap: 34px;
  align-items: start;
}
@media (min-width: 1080px) {
  .layout {
    grid-template-columns: minmax(0, 1fr) 340px;
  }
}
.main {
  min-width: 0;
}
.media-slider {
  margin-bottom: 30px;
}
.media-frame {
  position: relative;
  overflow: hidden;
  border-radius: 20px;
  background: #111;
  border: 1px solid var(--line);
  box-shadow: 0 18px 44px -30px rgba(0, 0, 0, 0.45);
}
.media-viewport {
  position: relative;
  height: clamp(240px, 32vw, 400px);
  overflow: hidden;
}
.media-track {
  display: flex;
  height: 100%;
  transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1);
  will-change: transform;
}
.media-slide {
  flex: 0 0 100%;
  min-width: 0;
  height: 100%;
  padding: 0;
  margin: 0;
  border: 0;
  background: #111;
  cursor: zoom-in;
  position: relative;
}
.media-slide:focus-visible,
.media-nav:focus-visible,
.media-dot:focus-visible {
  outline: 2px solid var(--gold);
  outline-offset: 3px;
}
.media-main {
  width: 100%;
  height: 100%;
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
  transition:
    transform 0.25s ease,
    background 0.25s ease;
  z-index: 3;
  pointer-events: none;
}
.media-frame:hover .media-zoom {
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
  background: rgba(255, 255, 255, 0.92);
  color: #1a1407;
  box-shadow: 0 10px 24px -14px rgba(0, 0, 0, 0.55);
  cursor: pointer;
  transition:
    transform 0.25s ease,
    background 0.25s ease,
    opacity 0.25s ease;
  z-index: 4;
  opacity: 0.92;
}
.media-nav:hover {
  transform: translateY(-50%) scale(1.04);
  background: #fff;
  opacity: 1;
}
.media-nav.prev {
  left: 14px;
}
.media-nav.next {
  right: 14px;
}
.img-fallback {
  height: clamp(240px, 32vw, 400px);
  display: grid;
  place-items: center;
  color: var(--goldd);
  background: var(--alt);
}
.media-dots {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 14px 6px 2px;
}
.media-dot {
  width: 9px;
  height: 9px;
  padding: 0;
  border: 0;
  border-radius: 999px;
  background: color-mix(in srgb, var(--gold) 22%, var(--line));
  cursor: pointer;
  transition:
    width 0.25s ease,
    background 0.25s ease,
    transform 0.25s ease;
}
.media-dot:hover {
  transform: scale(1.15);
  background: color-mix(in srgb, var(--gold) 60%, var(--line));
}
.media-dot.active {
  width: 28px;
  background: linear-gradient(90deg, var(--goldd), var(--gold));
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
  padding: 26px 26px 24px;
  border: 1px solid var(--line);
  border-radius: 18px;
  background: var(--sf);
  box-shadow: 0 14px 34px -30px var(--sh);
  min-width: 0;
}
.detail-icon {
  display: inline-grid;
  place-items: center;
  width: 46px;
  height: 46px;
  margin-bottom: 14px;
  border-radius: 12px;
  background: color-mix(in srgb, var(--gold) 14%, transparent);
  color: var(--goldd);
  border: 1px solid color-mix(in srgb, var(--gold) 28%, var(--line));
}
.detail-card h3 {
  font-size: 20px;
  margin: 0 0 10px;
  color: var(--ink);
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
  background: rgba(8, 8, 8, 0.92);
}
.lightbox-figure {
  margin: 0;
  min-width: 0;
  width: 100%;
  height: calc(100vh - 96px);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
}
.lightbox-img {
  max-width: min(100%, 1280px);
  max-height: calc(100vh - 140px);
  width: auto;
  height: auto;
  object-fit: contain;
  border-radius: 10px;
  display: block;
  box-shadow: 0 24px 70px -30px rgba(0, 0, 0, 0.8);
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
.side {
  display: grid;
  gap: 20px;
}
@media (min-width: 1080px) {
  .side {
    position: sticky;
    top: 96px;
    align-self: start;
  }
}
.side-card {
  padding: 24px;
  border: 1px solid var(--line);
  border-radius: 20px;
  background: var(--sf);
  box-shadow: 0 16px 38px -30px var(--sh);
}
.side-services {
  max-height: min(560px, calc(100vh - 120px));
  display: flex;
  flex-direction: column;
}
.side-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 14px;
}
.side-card h4 {
  font-size: 20px;
  font-weight: 700;
  margin: 0;
  color: var(--ink);
}
.side-count {
  display: grid;
  place-items: center;
  min-width: 30px;
  height: 30px;
  padding: 0 8px;
  border-radius: 999px;
  background: color-mix(in srgb, var(--gold) 14%, transparent);
  color: var(--goldd);
  font-size: 12px;
  font-weight: 700;
}
.side-links {
  display: grid;
  gap: 2px;
  max-height: 420px;
  overflow: auto;
  padding-inline-end: 6px;
  scrollbar-width: thin;
  scrollbar-color: color-mix(in srgb, var(--gold) 55%, var(--line)) transparent;
}
@media (min-width: 1080px) {
  .side-services .side-links {
    max-height: none;
    min-height: 0;
    flex: 1;
  }
}
.side-links::-webkit-scrollbar {
  width: 5px;
}
.side-links::-webkit-scrollbar-thumb {
  background: color-mix(in srgb, var(--gold) 55%, var(--line));
  border-radius: 999px;
}
.side-link {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 9px 8px;
  border-radius: 10px;
  color: var(--ink);
  text-decoration: none;
  font-weight: 500;
  font-size: 14px;
  line-height: 1.35;
  transition:
    background 0.25s ease,
    color 0.25s ease,
    transform 0.25s ease;
}
.side-link:hover {
  background: color-mix(in srgb, var(--gold) 8%, transparent);
  color: var(--goldd);
  transform: translateX(2px);
}
.side-link + .side-link {
  border-top: 1px solid var(--line);
}
.side-link-icon {
  display: grid;
  place-items: center;
  width: 32px;
  height: 32px;
  flex: none;
  border-radius: 9px;
  background: linear-gradient(
    135deg,
    color-mix(in srgb, var(--gold) 22%, transparent),
    color-mix(in srgb, var(--gold) 8%, transparent)
  );
  border: 1px solid color-mix(in srgb, var(--gold) 30%, var(--line));
  color: var(--goldd);
  transition:
    transform 0.25s ease,
    background 0.25s ease,
    color 0.25s ease;
}
.side-link:hover .side-link-icon {
  transform: scale(1.04);
  background: linear-gradient(135deg, var(--goldd), var(--gold2));
  color: #1a1407;
  border-color: transparent;
}
.side-link-text {
  min-width: 0;
  line-height: 1.4;
}
.side-link-arrow {
  margin-inline-start: auto;
  color: var(--mut);
  flex: none;
}
.side-contact {
  background:
    linear-gradient(180deg, color-mix(in srgb, var(--gold) 10%, var(--sf)) 0%, var(--sf) 140px),
    var(--sf);
}
.side-contact-kicker {
  margin: 0 0 8px;
  color: var(--goldd);
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}
.side-contact-text {
  margin: 10px 0 18px;
  color: var(--mut);
  font-size: 14px;
  line-height: 1.75;
}
.side-contact-actions {
  display: grid;
  gap: 10px;
  margin-bottom: 16px;
}
.side-contact-btn {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 0;
  color: var(--ink);
  text-decoration: none;
}
.side-contact-btn + .side-contact-btn {
  border-top: 1px solid var(--line);
}
.side-contact-btn-icon {
  display: grid;
  place-items: center;
  width: 42px;
  height: 42px;
  flex: none;
  border-radius: 12px;
  background: var(--alt);
  color: var(--goldd);
}
.side-contact-btn-icon.wa {
  background: color-mix(in srgb, #25d366 14%, transparent);
  color: #1a9a50;
}
.side-contact-btn-icon.mail {
  background: color-mix(in srgb, #d97706 14%, transparent);
  color: #b45309;
}
.side-contact-btn small {
  display: block;
  margin-bottom: 2px;
  color: var(--mut);
  font-size: 12px;
}
.side-contact-btn strong {
  font-size: 14px;
  line-height: 1.35;
  overflow-wrap: anywhere;
}
.side-quote-btn {
  width: 100%;
  justify-content: center;
}
@media (max-width: 1079px) {
  .service-tabs {
    display: flex;
  }
  .side {
    grid-template-columns: 1fr;
  }
  .side-services {
    display: none;
  }
}
@media (max-width: 720px) {
  .media-viewport {
    height: min(62vw, 320px);
  }
  .media-nav {
    width: 40px;
    height: 40px;
  }
  .lightbox {
    grid-template-columns: 1fr 1fr;
    grid-template-areas: 'fig fig' 'prev next';
    align-content: center;
    padding: 64px 16px 20px;
    gap: 12px;
  }
  .lightbox-figure {
    grid-area: fig;
    height: auto;
  }
  .lightbox-nav.prev {
    grid-area: prev;
    justify-self: end;
  }
  .lightbox-nav.next {
    grid-area: next;
    justify-self: start;
  }
  .lightbox-img {
    max-height: calc(100vh - 190px);
  }
}
@media (max-width: 640px) {
  .service-tab {
    padding: 10px 14px;
    font-size: 12.5px;
  }
  .thumb {
    flex-basis: 72px;
    width: 72px;
    height: 54px;
  }
  .why-badge {
    left: 10px;
    bottom: 10px;
    padding: 7px 10px;
    gap: 2px;
    border-radius: 10px;
  }
  [dir='rtl'] .why-badge {
    left: auto;
    right: 10px;
  }
  .why-badge strong {
    font-size: 18px;
  }
  .why-badge span {
    font-size: 9px;
    letter-spacing: 0.03em;
    line-height: 1.3;
  }
}

/* Rich content sections */
.block {
  margin-bottom: 42px;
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
  background: linear-gradient(180deg, transparent 42%, rgba(7, 11, 22, 0.55));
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
  left: 20px;
  bottom: 20px;
  z-index: 2;
  display: inline-flex;
  flex-direction: column;
  padding: 12px 18px;
  border: 1px solid rgba(245, 221, 145, 0.35);
  border-radius: 14px;
  background: rgba(7, 11, 22, 0.62);
  color: #fff;
  backdrop-filter: blur(8px);
}
[dir='rtl'] .why-badge {
  left: auto;
  right: 20px;
}
.why-badge strong {
  font-size: 26px;
  line-height: 1;
  color: var(--gold2);
}
.why-badge span {
  font-size: 12px;
  letter-spacing: 0.04em;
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
.faq-list {
  display: grid;
  gap: 10px;
  margin-top: 20px;
}
.faq-item {
  overflow: hidden;
  border: 1px solid var(--line);
  border-radius: 14px;
  background: var(--sf);
}
.faq-item summary {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 16px 18px;
  color: var(--ink);
  font-weight: 600;
  list-style: none;
  cursor: pointer;
}
.faq-item summary::-webkit-details-marker {
  display: none;
}
.faq-icon {
  display: grid;
  place-items: center;
  flex: none;
  width: 28px;
  height: 28px;
  border-radius: 8px;
  background: color-mix(in srgb, var(--gold) 12%, transparent);
  color: var(--goldd);
  transition:
    transform 0.3s ease,
    background 0.3s ease;
}
.faq-item[open] .faq-icon {
  transform: rotate(45deg);
  background: linear-gradient(135deg, var(--goldd), var(--gold2));
  color: var(--blk);
}
.faq-item p {
  margin: 0;
  padding: 0 18px 18px;
  font-size: 14.5px;
  line-height: 1.75;
  color: var(--mut);
}
</style>
