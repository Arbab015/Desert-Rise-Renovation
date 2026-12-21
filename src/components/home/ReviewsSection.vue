<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import AppIcon from '@/components/ui/AppIcon.vue'
import ReviewModal from '@/components/ui/ReviewModal.vue'
import logoBirchfort from '@/assets/images/clients-logo/birchfort.webp'
import logoMtm from '@/assets/images/clients-logo/mtm-properties.webp'
import logoNextNest from '@/assets/images/clients-logo/next-nest.webp'

const star =
  'M12 2.6l2.95 5.98 6.6.96-4.78 4.66 1.13 6.57L12 17.67l-5.9 3.1 1.13-6.57L2.45 9.54l6.6-.96z'
const reviews = [
  { key: 'r1', stars: 5, logo: logoBirchfort, fit: 'contain' },
  { key: 'r2', stars: 5, logo: logoNextNest, fit: 'cover' },
  { key: 'r3', stars: 5, logo: logoMtm, fit: 'cover' },
]

const current = ref(0)
const perView = ref(3)
const touchStartX = ref(0)
const showReview = ref(false)

function updatePerView() {
  const w = window.innerWidth
  perView.value = w <= 760 ? 1 : w <= 1200 ? 2 : 3
  if (current.value > maxIndex.value) current.value = maxIndex.value
}

const maxIndex = computed(() => Math.max(0, reviews.length - perView.value))
const canSlide = computed(() => reviews.length > perView.value)
const isRtl = () => document.documentElement.dir === 'rtl'
const trackStyle = computed(() => {
  const offset = current.value * (100 / perView.value)
  return { transform: `translateX(${isRtl() ? offset : -offset}%)` }
})

function next() {
  if (!canSlide.value) return
  current.value = current.value >= maxIndex.value ? 0 : current.value + 1
}
function prev() {
  if (!canSlide.value) return
  current.value = current.value <= 0 ? maxIndex.value : current.value - 1
}
function goTo(i) {
  current.value = Math.min(Math.max(i, 0), maxIndex.value)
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

onMounted(() => {
  updatePerView()
  window.addEventListener('resize', updatePerView, { passive: true })
})
onBeforeUnmount(() => {
  window.removeEventListener('resize', updatePerView)
})
</script>

<template>
  <section id="reviews" class="section bg-alt">
    <div class="container-x">
      <div v-reveal class="reviews-head">
        <div class="reviews-head-top">
          <div>
            <span class="mb-6 block h-1 w-[84px] rounded bg-gradient-to-r from-ink to-gold" />
            <span class="eyebrow mb-5">{{ $t('reviews.eyebrow') }}</span>
            <h2 class="h2">{{ $t('reviews.heading') }}</h2>
            <p class="lead">{{ $t('reviews.lead') }}</p>
          </div>
          <div class="head-actions">
            <button class="review-btn" type="button" @click="showReview = true">
              <span>{{ $t('reviews.leaveReview') }}</span>
            </button>
            <div v-if="canSlide" class="nav-btns">
              <button class="nav-btn" type="button" :aria-label="$t('reviews.prev')" @click="prev">
                <AppIcon name="prev" :size="20" />
              </button>
              <button class="nav-btn" type="button" :aria-label="$t('reviews.next')" @click="next">
                <AppIcon name="next" :size="20" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div class="reviews-viewport" @touchstart.passive="onTouchStart" @touchend.passive="onTouchEnd">
        <div class="reviews-track" :style="trackStyle">
          <div v-for="(r, i) in reviews" :key="r.key" class="review-slide">
            <article v-reveal="i * 90" class="review-card">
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
                  <svg
                    v-for="n in 5"
                    :key="n"
                    viewBox="0 0 24 24"
                    :class="{ off: n > r.stars }"
                    aria-hidden="true"
                  >
                    <path :d="star" />
                  </svg>
                </span>
                <span class="rating-text">5.0</span>
                <span class="verified">
                  <AppIcon name="check" :size="12" :stroke="2.6" />{{ $t('reviews.verified') }}
                </span>
              </div>

              <div class="review-body-wrap" tabindex="0">
                <blockquote class="review-body">
                  {{ $t(`reviews.items.${r.key}.text`) }}
                </blockquote>
              </div>
            </article>
          </div>
        </div>
      </div>

      <div v-if="canSlide" class="reviews-dots" aria-label="Review navigation">
        <button
          v-for="n in maxIndex + 1"
          :key="n"
          class="dot-btn"
          :class="{ active: current === n - 1 }"
          type="button"
          :aria-label="`Go to review set ${n}`"
          :aria-current="current === n - 1 ? 'true' : undefined"
          @click="goTo(n - 1)"
        />
      </div>
      <ReviewModal :open="showReview" @close="showReview = false" />
    </div>
  </section>
</template>

<style scoped>
.reviews-head {
  margin-bottom: 42px;
}
.reviews-head-top {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 24px;
}
.head-actions { display: flex; align-items: center; gap: 14px; flex-wrap: wrap; justify-content: flex-end; }
.review-btn {
  display: inline-flex; align-items: center; justify-content: center; gap: 10px; padding: 12px 22px; border-radius: 999px;
  border: 1px solid transparent; background: linear-gradient(135deg, var(--goldd), var(--gold) 45%, var(--gold2));
  color: #1a1407; font-size: 13px; font-weight: 700; text-decoration: none; white-space: nowrap; cursor: pointer;
  box-shadow: 0 10px 24px -14px rgba(176, 132, 36, 0.65);
  transition: transform .25s ease, box-shadow .25s ease, filter .25s ease;
}
.review-btn:hover { transform: translateY(-2px); filter: saturate(1.03) brightness(0.98); box-shadow: 0 14px 28px -14px rgba(176, 132, 36, 0.8); }
.nav-btns {
  display: flex;
  align-items: center;
  gap: 10px;
  flex: none;
}
.nav-btn {
  display: inline-grid;
  place-items: center;
  width: 46px;
  height: 46px;
  border-radius: 14px;
  border: 1px solid var(--line);
  background: var(--sf);
  color: var(--ink);
  cursor: pointer;
  transition: transform 0.25s ease, border-color 0.25s ease, background 0.25s ease, color 0.25s ease;
}
.nav-btn:hover {
  transform: translateY(-2px);
  border-color: color-mix(in srgb, var(--gold) 60%, var(--line));
  background: color-mix(in srgb, var(--gold) 10%, var(--sf));
  color: var(--goldd);
}
.nav-btn:focus-visible,
.dot-btn:focus-visible {
  outline: 2px solid var(--gold);
  outline-offset: 3px;
}
.reviews-viewport {
  overflow: hidden;
}
.reviews-track {
  display: flex;
  align-items: stretch;
  transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1);
  will-change: transform;
}
.review-slide {
  flex: 0 0 calc(100% / 3);
  min-width: 0;
  padding: 6px 12px;
}
.review-card {
  position: relative;
  display: flex;
  flex-direction: column;
  min-width: 0;
  height: 100%;
  overflow: hidden;
  padding: 28px 26px 24px;
  border: 1px solid var(--line);
  border-radius: 22px;
  background:
    linear-gradient(180deg, color-mix(in srgb, var(--gold) 6%, var(--sf)) 0%, var(--sf) 130px),
    var(--sf);
  box-shadow: 0 20px 48px -34px var(--sh);
  transition:
    transform 0.35s ease,
    border-color 0.35s ease,
    box-shadow 0.35s ease;
}
.review-card::before {
  content: '';
  position: absolute;
  inset-inline: 26px;
  top: 0;
  height: 3px;
  border-radius: 0 0 8px 8px;
  background: linear-gradient(90deg, transparent, var(--gold), transparent);
  opacity: 0.65;
  transition: opacity 0.35s ease;
}
.review-card:hover {
  transform: translateY(-6px);
  border-color: color-mix(in srgb, var(--gold) 60%, var(--line));
  box-shadow: 0 32px 60px -30px var(--sh);
}
.review-card:hover::before {
  opacity: 1;
}
.card-top {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 18px;
}
.reviewer {
  display: flex;
  align-items: center;
  gap: 14px;
  min-width: 0;
}
.logo-wrap {
  display: grid;
  flex: none;
  place-items: center;
  width: 56px;
  height: 56px;
  padding: 6px;
  border: 1px solid var(--line);
  border-radius: 16px;
  background: #fff;
  overflow: hidden;
  box-shadow: 0 8px 18px -14px rgba(0, 0, 0, 0.35);
}
.client-logo {
  width: 100%;
  height: 100%;
  display: block;
}
.client-logo.contain {
  object-fit: contain;
}
.client-logo.cover {
  object-fit: cover;
  border-radius: 10px;
}
.who {
  display: flex;
  flex-direction: column;
  min-width: 0;
  gap: 3px;
}
.who strong {
  color: var(--ink);
  font-size: 16px;
  line-height: 1.3;
  font-weight: 700;
  overflow-wrap: anywhere;
}
.who > span {
  color: var(--mut);
  font-size: 12.5px;
  line-height: 1.45;
  overflow-wrap: anywhere;
}
.quote-mark {
  display: grid;
  place-items: center;
  flex: none;
  width: 44px;
  height: 44px;
  border-radius: 14px;
  color: var(--goldd);
  background: color-mix(in srgb, var(--gold) 12%, transparent);
}
:global([data-theme='dark'] .quote-mark) {
  color: var(--gold-light);
}
.rating-row {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
  margin-bottom: 16px;
  padding-bottom: 16px;
  border-bottom: 1px solid var(--line);
}
.stars {
  display: inline-flex;
  gap: 3px;
  color: #f3b41b;
}
.stars svg {
  width: 16px;
  height: 16px;
  fill: currentColor;
}
.stars svg.off {
  color: var(--line);
}
.rating-text {
  color: var(--ink);
  font-size: 13px;
  font-weight: 700;
}
.verified {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  margin-inline-start: auto;
  padding: 6px 11px;
  border-radius: 999px;
  border: 1px solid color-mix(in srgb, #22c55e 34%, transparent);
  background: color-mix(in srgb, #22c55e 14%, transparent);
  color: #15803d;
  font-size: 11px;
  font-weight: 700;
  white-space: nowrap;
  box-shadow: 0 6px 14px -12px #16a34a;
}
:global([data-theme='dark'] .verified) {
  border-color: color-mix(in srgb, #22c55e 40%, transparent);
  background: color-mix(in srgb, #22c55e 20%, transparent);
  color: #4ade80;
}

.review-body-wrap {
  position: relative;
  flex: 1;
  max-height: 244px;
  overflow-y: auto;
  padding-inline-end: 10px;
  scrollbar-width: thin;
  scrollbar-color: color-mix(in srgb, var(--gold) 60%, var(--line)) transparent;
}
.review-body-wrap:focus-visible {
  outline: 2px solid var(--gold);
  outline-offset: 4px;
  border-radius: 8px;
}
.review-body-wrap::-webkit-scrollbar {
  width: 6px;
}
.review-body-wrap::-webkit-scrollbar-track {
  background: transparent;
}
.review-body-wrap::-webkit-scrollbar-thumb {
  background: color-mix(in srgb, var(--gold) 60%, var(--line));
  border-radius: 999px;
}
.review-body-wrap::-webkit-scrollbar-thumb:hover {
  background: var(--goldd);
}
.review-body {
  margin: 0;
  color: var(--mut);
  font-size: 14.5px;
  line-height: 1.85;
  white-space: pre-line;
  overflow-wrap: anywhere;
}

.reviews-dots {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  margin-top: 22px;
}
.dot-btn {
  width: 10px;
  height: 10px;
  padding: 0;
  border: 0;
  border-radius: 999px;
  background: color-mix(in srgb, var(--gold) 25%, var(--line));
  cursor: pointer;
  transition: transform 0.25s ease, background 0.25s ease, width 0.25s ease;
}
.dot-btn:hover {
  transform: scale(1.15);
  background: color-mix(in srgb, var(--gold) 60%, var(--line));
}
.dot-btn.active {
  width: 28px;
  background: linear-gradient(90deg, var(--goldd), var(--gold));
}

@media (max-width: 1200px) {
  .review-slide {
    flex-basis: 50%;
  }
  .review-body-wrap {
    max-height: 210px;
  }
}
@media (max-width: 760px) {
  .reviews-head-top {
    align-items: flex-start;
    flex-direction: column;
  }
  .head-actions { width: 100%; justify-content: space-between; }
  .review-slide {
    flex-basis: 100%;
    padding: 4px 4px;
  }
}
@media (max-width: 640px) {
  .review-card {
    padding: 22px 20px;
  }
  .quote-mark {
    width: 40px;
    height: 40px;
  }
  .verified {
    margin-inline-start: 0;
  }
  .review-body-wrap {
    max-height: 200px;
  }
}
@media (max-width: 520px) {
  .review-btn { width: 100%; justify-content: center; }
  .nav-btns { margin-inline-start: auto; }
}
</style>
