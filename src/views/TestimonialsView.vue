<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import AppIcon from '@/components/ui/AppIcon.vue'
import PageHero from '@/components/layout/PageHero.vue'
import CtaBand from '@/components/layout/CtaBand.vue'
import ReviewModal from '@/components/ui/ReviewModal.vue'
import logoBirchfort from '@/assets/images/clients-logo/birchfort.webp'
import logoMtm from '@/assets/images/clients-logo/mtm-properties.webp'
import logoNextNest from '@/assets/images/clients-logo/next-nest.webp'
import teamWork from '@/assets/images/desert-rise-renovation-team-at-work.webp'

const starIconPath =
  'M12 2.6l2.95 5.98 6.6.96-4.78 4.66 1.13 6.57L12 17.67l-5.9 3.1 1.13-6.57L2.45 9.54l6.6-.96z'

const reviews = [
  { key: 'r1', stars: 5, logo: logoBirchfort, fit: 'contain' },
  { key: 'r2', stars: 5, logo: logoNextNest, fit: 'cover' },
  { key: 'r3', stars: 5, logo: logoMtm, fit: 'cover' },
]

const clients = [
  {
    key: 'birchfort',
    name: 'Birchfort',
    logo: logoBirchfort,
    href: 'https://www.instagram.com/birchfort?lqvp=MTBoMHJ1NHhrNGdhOA==',
  },
  {
    key: 'nextNest',
    name: 'Next Nest Properties',
    logo: logoNextNest,
    href: 'https://www.instagram.com/next_nest_properties?cnvx=MW9tamkydjFqczE5Zw==',
  },
  {
    key: 'mtm',
    name: 'MTM Properties L.L.C',
    logo: logoMtm,
    href: 'https://www.instagram.com/mtm_propertiesdxb?dmpr=b3VmbHl6ZXF1c2tn',
  },
]

const stats = [
  { key: 'years', value: '15+' },
  { key: 'projects', value: '500+' },
  { key: 'repeat', value: '90%' },
]

const activeReviewIndex = ref(0)
const reviewsPerView = ref(3)
const touchStartClientX = ref(0)
const isReviewModalOpen = ref(false)

function updateReviewsPerView() {
  const viewportWidth = window.innerWidth
  reviewsPerView.value = viewportWidth <= 760 ? 1 : viewportWidth <= 1100 ? 2 : 3
  if (activeReviewIndex.value > maxReviewIndex.value)
    activeReviewIndex.value = maxReviewIndex.value
}
const maxReviewIndex = computed(() => Math.max(0, reviews.length - reviewsPerView.value))
const canSlideReviews = computed(() => reviews.length > reviewsPerView.value)
const isRtl = () => document.documentElement.dir === 'rtl'
const reviewsTrackStyle = computed(() => {
  const offset = activeReviewIndex.value * (100 / reviewsPerView.value)
  return { transform: `translateX(${isRtl() ? offset : -offset}%)` }
})
function next() {
  if (!canSlideReviews.value) return
  activeReviewIndex.value =
    activeReviewIndex.value >= maxReviewIndex.value ? 0 : activeReviewIndex.value + 1
}
function prev() {
  if (!canSlideReviews.value) return
  activeReviewIndex.value =
    activeReviewIndex.value <= 0 ? maxReviewIndex.value : activeReviewIndex.value - 1
}
function goTo(index) {
  activeReviewIndex.value = Math.min(Math.max(index, 0), maxReviewIndex.value)
}
function onTouchStart(event) {
  touchStartClientX.value = event.changedTouches[0].clientX
}
function onTouchEnd(event) {
  const deltaX = event.changedTouches[0].clientX - touchStartClientX.value
  if (Math.abs(deltaX) < 40) return
  if (deltaX < 0) next()
  else prev()
}
onMounted(() => {
  updateReviewsPerView()
  window.addEventListener('resize', updateReviewsPerView, { passive: true })
})
onBeforeUnmount(() => window.removeEventListener('resize', updateReviewsPerView))
</script>

<template>
  <div class="ts-page">
    <PageHero
      variant="service"
      :eyebrow="$t('pages.testimonialsPage.eyebrow')"
      :title="$t('pages.testimonialsPage.title')"
      :lead="$t('pages.testimonialsPage.lead')"
      :image="teamWork"
      :image-alt="$t('pages.testimonialsPage.title')"
      :breadcrumb="[{ label: $t('nav.testimonials') }]"
    />

    <section class="section ts-summary">
      <div class="container-x summary-grid">
        <div v-reveal class="summary-copy">
          <span class="eyebrow eyebrow-dark mb-4">{{
            $t('pages.testimonialsPage.summaryEyebrow')
          }}</span>
          <h2 class="h2">{{ $t('pages.testimonialsPage.summaryTitle') }}</h2>
          <p class="lead">{{ $t('pages.testimonialsPage.summaryText') }}</p>

          <div class="rating">
            <strong>5.0</strong>
            <div class="rating-meta">
              <span class="stars" aria-hidden="true">
                <svg v-for="n in 5" :key="n" viewBox="0 0 24 24"><path :d="starIconPath" /></svg>
              </span>
              <span class="rating-label">{{ $t('pages.testimonialsPage.ratingLabel') }}</span>
            </div>
          </div>
        </div>

        <div v-reveal="90" class="summary-stats">
          <div v-for="s in stats" :key="s.key" class="ts-stat">
            <strong>{{ s.value }}</strong>
            <span>{{
              $t(`pages.testimonialsPage.stat${s.key.charAt(0).toUpperCase() + s.key.slice(1)}`)
            }}</span>
          </div>
        </div>
      </div>
    </section>

    <section class="section ts-wall">
      <div class="container-x">
        <div v-reveal class="wall-head">
          <div>
            <span class="eyebrow eyebrow-dark mb-4">{{ $t('pages.testimonialsPage.wallEyebrow') }}</span>
            <h2 class="h2">{{ $t('pages.testimonialsPage.wallTitle') }}</h2>
            <p class="lead">{{ $t('pages.testimonialsPage.wallLead') }}</p>
          </div>
          <div class="wall-actions">
            <button class="review-btn" type="button" @click="isReviewModalOpen = true">
              <span>{{ $t('reviews.leaveReview') }}</span>
            </button>
            <div v-if="canSlideReviews" class="nav-btns">
              <button class="nav-btn" type="button" :aria-label="$t('reviews.prev')" @click="prev">
                <AppIcon name="prev" :size="20" />
              </button>
              <button class="nav-btn" type="button" :aria-label="$t('reviews.next')" @click="next">
                <AppIcon name="next" :size="20" />
              </button>
            </div>
          </div>
        </div>

        <div class="reviews-viewport" @touchstart.passive="onTouchStart" @touchend.passive="onTouchEnd">
          <div class="reviews-track" :style="reviewsTrackStyle">
            <div v-for="(r, i) in reviews" :key="r.key" class="review-slide">
              <article v-reveal="i * 90" class="quote-card">
                <div class="card-top">
                  <div class="reviewer">
                    <span class="logo-wrap">
                      <img
                        :src="r.logo"
                        :alt="$t(`reviews.items.${r.key}.name`)"
                        class="client-logo"
                        :class="r.fit"
                        loading="lazy"
                      />
                    </span>
                    <div class="who">
                      <strong>{{ $t(`reviews.items.${r.key}.name`) }}</strong>
                      <span>{{ $t(`reviews.items.${r.key}.role`) }}</span>
                    </div>
                  </div>
                  <span class="quote-mark" aria-hidden="true">
                    <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
                      <path d="M14 17h3l2-4V7h-6v6h3l-2 4zm-8 0h3l2-4V7H5v6h3l-2 4z" />
                    </svg>
                  </span>
                </div>

                <div class="rating-row">
                  <span class="stars" :aria-label="`${r.stars} out of 5 stars`">
                    <svg v-for="n in 5" :key="n" viewBox="0 0 24 24" :class="{ off: n > r.stars }" aria-hidden="true">
                      <path :d="starIconPath" />
                    </svg>
                  </span>
                  <span class="rating-text">5.0</span>
                  <span class="verified">
                    <AppIcon name="check" :size="12" :stroke="2.6" />{{ $t('reviews.verified') }}
                  </span>
                </div>

                <div class="review-body-wrap" tabindex="0">
                  <blockquote class="review-body">{{ $t(`reviews.items.${r.key}.text`) }}</blockquote>
                </div>
              </article>
            </div>
          </div>
        </div>

        <div v-if="canSlideReviews" class="reviews-dots" aria-label="Review navigation">
          <button
            v-for="n in maxReviewIndex + 1"
            :key="n"
            class="dot-btn"
            :class="{ active: activeReviewIndex === n - 1 }"
            type="button"
            :aria-label="`Go to review set ${n}`"
            :aria-current="activeReviewIndex === n - 1 ? 'true' : undefined"
            @click="goTo(n - 1)"
          />
        </div>
      </div>
    </section>

    <section class="section ts-clients">
      <div class="container-x">
        <div v-reveal class="clients-head">
          <span class="eyebrow eyebrow-dark mb-4">{{ $t('pages.testimonialsPage.clientsEyebrow') }}</span>
          <h2 class="h2">{{ $t('pages.testimonialsPage.clientsTitle') }}</h2>
          <p class="lead">{{ $t('pages.testimonialsPage.clientsLead') }}</p>
        </div>
      </div>

      <div v-reveal class="logo-marquee">
        <div class="logo-track">
          <div v-for="set in 2" :key="`set-${set}`" class="logo-set" :inert="set > 1 ? '' : null" :aria-hidden="set > 1">
            <template v-for="m in 4" :key="`rep-${m}`">
              <a
                v-for="c in clients"
                :key="`${set}-${m}-${c.key}`"
                class="client-logo-item"
                :href="c.href"
                target="_blank"
                rel="noopener noreferrer"
                :aria-label="c.name"
                :aria-hidden="m > 1"
                :tabindex="m > 1 ? -1 : undefined"
              >
                <span class="logo-frame">
                  <img
                    :src="c.logo"
                    :alt="c.name"
                    class="client-logo-img"
                    :class="{ 'logo-cropped': c.key === 'birchfort' }"
                    loading="lazy"
                  />
                </span>
                <span class="client-meta">
                  <span class="client-name">{{ c.name }}</span>
                  <span class="client-tag">{{ $t('pages.testimonialsPage.clientsEyebrow') }}</span>
                </span>
              </a>
            </template>
          </div>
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
    <ReviewModal :open="isReviewModalOpen" @close="isReviewModalOpen = false" />
  </div>
</template>

<style scoped>
.ts-page .section {
  padding-block: clamp(32px, 4vw, 60px);
}

.summary-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.1fr) minmax(0, 0.9fr);
  align-items: center;
  gap: clamp(28px, 4vw, 56px);
}
.summary-copy .h2 {
  margin-bottom: 12px;
}
.rating {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-top: 26px;
  padding: 18px 22px;
  width: fit-content;
  border: 1px solid var(--line);
  border-radius: 18px;
  background: linear-gradient(120deg, color-mix(in srgb, var(--gold) 8%, var(--sf)), var(--sf) 70%);
  box-shadow: 0 16px 34px -30px var(--sh);
}
.rating > strong {
  font-family: var(--font-display);
  font-size: 42px;
  line-height: 1;
  color: var(--goldd);
}
:global([data-theme='dark'] .rating > strong) {
  color: var(--gold2);
}
.rating-meta {
  display: flex;
  flex-direction: column;
  gap: 5px;
}
.stars {
  display: inline-flex;
  gap: 2px;
  color: var(--gold);
}
.stars svg {
  width: 16px;
  height: 16px;
  fill: currentColor;
}
.stars svg.off {
  fill: color-mix(in srgb, var(--mut) 40%, transparent);
}
.rating-label {
  font-size: 12.5px;
  font-weight: 600;
  letter-spacing: 0.04em;
  color: var(--mut);
}
.summary-stats {
  display: grid;
  gap: 14px;
}
.ts-stat {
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
.ts-stat strong {
  font-family: var(--font-display);
  font-size: clamp(28px, 3vw, 38px);
  line-height: 1;
  color: var(--goldd);
}
:global([data-theme='dark'] .ts-stat strong) {
  color: var(--gold2);
}
.ts-stat span {
  font-size: 12.5px;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--mut);
  text-align: end;
}

.ts-wall { background: color-mix(in srgb, var(--alt) 40%, var(--bg)); }
.wall-head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 24px;
  margin-bottom: 36px;
}
.wall-head .h2 { margin-bottom: 10px; }
.wall-actions { display: flex; align-items: center; gap: 14px; flex-wrap: wrap; justify-content: flex-end; }
.review-btn {
  display: inline-flex; align-items: center; justify-content: center; gap: 10px; padding: 12px 22px; border-radius: 999px;
  border: 1px solid transparent; background: linear-gradient(135deg, var(--goldd), var(--gold) 45%, var(--gold2));
  color: #1a1407; font-size: 13px; font-weight: 700; text-decoration: none; white-space: nowrap; cursor: pointer;
  box-shadow: 0 10px 24px -14px rgba(176, 132, 36, 0.65);
  transition: transform .25s ease, box-shadow .25s ease, filter .25s ease;
}
.review-btn:hover { transform: translateY(-2px); filter: saturate(1.03) brightness(0.98); box-shadow: 0 14px 28px -14px rgba(176, 132, 36, 0.8); }
.nav-btns { display: flex; align-items: center; gap: 10px; flex: none; }
.nav-btn {
  display: inline-grid; place-items: center; width: 46px; height: 46px; border-radius: 14px;
  border: 1px solid var(--line); background: var(--sf); color: var(--ink); cursor: pointer;
  transition: transform .25s ease, border-color .25s ease, background .25s ease, color .25s ease;
}
.nav-btn:hover { transform: translateY(-2px); border-color: color-mix(in srgb, var(--gold) 60%, var(--line)); background: color-mix(in srgb, var(--gold) 10%, var(--sf)); color: var(--goldd); }
.nav-btn:focus-visible, .dot-btn:focus-visible { outline: 2px solid var(--gold); outline-offset: 3px; }
.reviews-viewport { overflow: hidden; }
.reviews-track { display: flex; align-items: stretch; transition: transform .45s cubic-bezier(.22,1,.36,1); will-change: transform; }
.review-slide { flex: 0 0 calc(100% / 3); min-width: 0; padding: 6px 12px; }
.quote-card {
  position: relative; display: flex; flex-direction: column; min-width: 0; height: 100%; overflow: hidden;
  padding: 28px 26px 24px; border: 1px solid var(--line); border-radius: 22px;
  background: linear-gradient(180deg, color-mix(in srgb, var(--gold) 6%, var(--sf)) 0%, var(--sf) 130px), var(--sf);
  box-shadow: 0 20px 48px -34px var(--sh);
  transition: transform .35s ease, border-color .35s ease, box-shadow .35s ease;
}
.quote-card::before {
  content: ''; position: absolute; inset-inline: 26px; top: 0; height: 3px; border-radius: 0 0 8px 8px;
  background: linear-gradient(90deg, transparent, var(--gold), transparent); opacity: .65; transition: opacity .35s ease;
}
.quote-card:hover { transform: translateY(-6px); border-color: color-mix(in srgb, var(--gold) 60%, var(--line)); box-shadow: 0 32px 60px -30px var(--sh); }
.quote-card:hover::before { opacity: 1; }
.card-top { display: flex; align-items: flex-start; justify-content: space-between; gap: 16px; margin-bottom: 18px; }
.reviewer { display: flex; align-items: center; gap: 14px; min-width: 0; }
.logo-wrap {
  display: grid; flex: none; place-items: center; width: 56px; height: 56px; padding: 6px;
  border: 1px solid var(--line); border-radius: 16px; background: #fff; overflow: hidden; box-shadow: 0 8px 18px -14px rgba(0,0,0,.35);
}
.client-logo { width: 100%; height: 100%; display: block; }
.client-logo.contain { object-fit: contain; }
.client-logo.cover { object-fit: cover; border-radius: 10px; }
.who { display: flex; flex-direction: column; min-width: 0; gap: 3px; }
.who strong { color: var(--ink); font-size: 16px; line-height: 1.3; font-weight: 700; overflow-wrap: anywhere; }
.who > span { color: var(--mut); font-size: 12.5px; line-height: 1.45; overflow-wrap: anywhere; }
.quote-mark {
  display: grid; place-items: center; flex: none; width: 44px; height: 44px; border-radius: 14px;
  color: var(--goldd); background: color-mix(in srgb, var(--gold) 12%, transparent);
}
:global([data-theme='dark'] .quote-mark) { color: var(--gold-light); }
.rating-row { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; margin-bottom: 16px; padding-bottom: 16px; border-bottom: 1px solid var(--line); }
.stars { display: inline-flex; gap: 3px; color: #f3b41b; }
.stars svg { width: 16px; height: 16px; fill: currentColor; }
.stars svg.off { color: var(--line); }
.rating-text { color: var(--ink); font-size: 13px; font-weight: 700; }
.verified {
  display: inline-flex; align-items: center; gap: 5px; margin-inline-start: auto; padding: 6px 11px; border-radius: 999px;
  border: 1px solid color-mix(in srgb, #22c55e 34%, transparent); background: color-mix(in srgb, #22c55e 14%, transparent);
  color: #15803d; font-size: 11px; font-weight: 700; white-space: nowrap; box-shadow: 0 6px 14px -12px #16a34a;
}
:global([data-theme='dark'] .verified) { border-color: color-mix(in srgb, #22c55e 40%, transparent); background: color-mix(in srgb, #22c55e 20%, transparent); color: #4ade80; }
.review-body-wrap { position: relative; flex: 1; max-height: 244px; overflow-y: auto; padding-inline-end: 10px; scrollbar-width: thin; scrollbar-color: color-mix(in srgb, var(--gold) 60%, var(--line)) transparent; }
.review-body-wrap:focus-visible { outline: 2px solid var(--gold); outline-offset: 4px; border-radius: 8px; }
.review-body-wrap::-webkit-scrollbar { width: 6px; }
.review-body-wrap::-webkit-scrollbar-track { background: transparent; }
.review-body-wrap::-webkit-scrollbar-thumb { background: color-mix(in srgb, var(--gold) 60%, var(--line)); border-radius: 999px; }
.review-body-wrap::-webkit-scrollbar-thumb:hover { background: var(--goldd); }
.review-body { margin: 0; color: var(--mut); font-size: 14.5px; line-height: 1.85; white-space: pre-line; overflow-wrap: anywhere; }
.reviews-dots { display: flex; align-items: center; justify-content: center; gap: 10px; margin-top: 22px; }
.dot-btn { width: 10px; height: 10px; padding: 0; border: 0; border-radius: 999px; background: color-mix(in srgb, var(--gold) 25%, var(--line)); cursor: pointer; transition: transform .25s ease, background .25s ease, width .25s ease; }
.dot-btn:hover { transform: scale(1.15); background: color-mix(in srgb, var(--gold) 60%, var(--line)); }
.dot-btn.active { width: 28px; background: linear-gradient(90deg, var(--goldd), var(--gold)); }

.ts-clients {
  overflow: hidden;
  background: radial-gradient(ellipse 50% 80% at 50% -10%, color-mix(in srgb, var(--gold) 9%, transparent), transparent 68%),
    linear-gradient(180deg, var(--bg) 0%, color-mix(in srgb, var(--alt) 40%, var(--bg)) 100%);
}
.clients-head { max-width: 620px; margin-bottom: 34px; }
.logo-marquee {
  position: relative; overflow: hidden; padding-block: 8px;
  -webkit-mask-image: linear-gradient(90deg, transparent 0, #000 7%, #000 93%, transparent 100%);
  mask-image: linear-gradient(90deg, transparent 0, #000 7%, #000 93%, transparent 100%);
}
.logo-track { display: flex; width: max-content; animation: logo-scroll 34s linear infinite; }
.logo-marquee:hover .logo-track { animation-play-state: paused; }
.logo-set { display: flex; align-items: stretch; }
.client-logo-item {
  display: flex; flex: none; flex-direction: column; align-items: center; gap: 16px; text-decoration: none; color: inherit;
  min-width: clamp(200px, 20vw, 260px); padding: 10px 28px; background: transparent; border: 0; text-align: center;
}
.logo-frame {
  position: relative; display: grid; place-items: center; width: 100%; height: 120px; padding: 10px 0;
  background: transparent; border: 0; border-radius: 0; overflow: visible;
}
.logo-frame::after {
  content: ''; position: absolute; left: 50%; bottom: -2px; width: 56px; height: 3px; border-radius: 999px;
  transform: translateX(-50%); background: linear-gradient(90deg, transparent, var(--gold), transparent); transition: width .35s ease;
}
.client-logo-item:hover .logo-frame::after { width: 110px; }
.client-logo-img {
  display: block; width: auto; max-width: min(100%, 220px); height: auto; max-height: 88px; object-fit: contain;
  filter: saturate(.9) contrast(1.02); transition: transform .35s ease, filter .35s ease;
}
.client-logo-img.logo-cropped { max-width: 150px; max-height: 54px; object-view-box: inset(42.5% 12.5% 42.75% 13.75%); }
.client-logo-item:hover .client-logo-img { transform: translateY(-4px); filter: saturate(1) contrast(1.03); }
:global([data-theme='dark'] .client-logo-img) { filter: brightness(1.05) saturate(.9); }
:global([data-theme='dark'] .client-logo-item:hover .client-logo-img) { filter: brightness(1.08) saturate(1); }
.client-meta { display: flex; flex-direction: column; align-items: center; gap: 4px; min-width: 0; }
.client-name { font-size: 16px; font-weight: 700; color: var(--ink); line-height: 1.3; text-align: center; white-space: nowrap; }
.client-tag { font-size: 11px; font-weight: 700; letter-spacing: .1em; text-transform: uppercase; color: var(--mut); text-align: center; }
:global([dir='rtl'] .logo-track) { animation-direction: reverse; }
@keyframes logo-scroll { from { transform: translateX(-50%); } to { transform: translateX(0); } }

@media (max-width: 1100px) { .review-slide { flex-basis: 50%; } .review-body-wrap { max-height: 210px; } }
@media (max-width: 980px) {
  .summary-grid { grid-template-columns: 1fr; }
  .summary-stats { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .ts-stat { flex-direction: column; align-items: flex-start; gap: 6px; padding: 18px 20px; }
  .ts-stat span { text-align: start; }
}
@media (max-width: 760px) {
  .wall-head { align-items: flex-start; flex-direction: column; }
  .wall-actions { width: 100%; justify-content: space-between; }
  .review-slide { flex-basis: 100%; padding: 4px 4px; }
}
@media (max-width: 640px) { .quote-card { padding: 22px 20px; } .quote-mark { width: 40px; height: 40px; } .verified { margin-inline-start: 0; } .review-body-wrap { max-height: 200px; } }
@media (max-width: 560px) {
  .summary-stats { grid-template-columns: 1fr; } .rating { width: 100%; }
  .client-logo-item { min-width: 170px; padding: 10px 18px; }
  .client-logo-img.logo-cropped { max-width: 128px; max-height: 46px; }
  .logo-frame { height: 90px; }
  .logo-track { animation-duration: 26s; }
}
@media (max-width: 520px) {
  .client-logo-img.logo-cropped { max-width: 120px; max-height: 42px; }
  .wall-actions { gap: 10px; }
  .review-btn { width: 100%; justify-content: center; }
  .nav-btns { margin-inline-start: auto; }
}
@media (prefers-reduced-motion: reduce) { .logo-track { animation: none; transform: translateX(0); } }
</style>
