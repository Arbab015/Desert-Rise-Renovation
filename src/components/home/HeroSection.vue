<script setup>
import { ref, nextTick, onMounted, onBeforeUnmount } from 'vue'
import { RouterLink } from 'vue-router'
import { useI18n } from 'vue-i18n'
import AppIcon from '@/components/ui/AppIcon.vue'
import { HERO_SLIDES, HERO_AUDIO, HERO_AUDIO_ON_FIRST_TOUCH } from '@/constants/site'
import van1 from '@/assets/images/vans/van-1.jpeg'
import van2 from '@/assets/images/vans/van-2.jpeg'
import van3 from '@/assets/images/vans/van-3.jpeg'

const { t } = useI18n()
const SLIDE_MS = 5000
const slides = HERO_SLIDES
const thumbs = [
  [van1, { objectPosition: '62% 50%' }],
  [van2, {}],
  [van3, {}],
].map(([src, style], i) => ({ src, style, caption: t(`hero.pill${i + 1}`) }))

const root = ref(null)
const i = ref(0)
const paused = ref(false)
const muted = ref(false)
const inView = ref(true)
const segEls = ref([])
const videoEls = ref([])
const audio = ref(null)
const hasAudio = ref(false)
let timer
let start = 0
let left = SLIDE_MS
let observer
let unlockBound = false

const setSeg = (el, n) => {
  if (el) segEls.value[n] = el
}
const setVideo = (el, n) => {
  if (el) videoEls.value[n] = el
}
const syncVideos = () => {
  videoEls.value.forEach((v, n) => {
    if (!v) return
    if (n === i.value && !paused.value && !document.hidden) v.play().catch(() => {})
    else v.pause()
  })
}
const syncSound = () => {
  const a = audio.value
  if (!a) return
  const shouldPlay = !muted.value && inView.value && !paused.value && !document.hidden
  if (shouldPlay) {
    const p = a.play()
    if (p && typeof p.catch === 'function') p.catch(() => bindUnlock())
  } else {
    a.pause()
  }
}
const unlock = () => {
  if (muted.value || !inView.value) return
  syncSound()
  if (audio.value && !audio.value.paused) unbindUnlock()
}
const bindUnlock = () => {
  if (unlockBound || !HERO_AUDIO_ON_FIRST_TOUCH) return
  unlockBound = true
  window.addEventListener('pointerdown', unlock, { passive: true })
  window.addEventListener('keydown', unlock)
  window.addEventListener('touchstart', unlock, { passive: true })
}
const unbindUnlock = () => {
  if (!unlockBound) return
  unlockBound = false
  window.removeEventListener('pointerdown', unlock)
  window.removeEventListener('keydown', unlock)
  window.removeEventListener('touchstart', unlock)
}
const run = (ms = SLIDE_MS) => {
  clearTimeout(timer)
  start = Date.now()
  left = ms
  if (!paused.value) timer = setTimeout(() => go(i.value + 1), ms)
}
function go(n) {
  i.value = (n + slides.length) % slides.length
  const v = videoEls.value[i.value]
  if (v) v.currentTime = 0
  nextTick(() => {
    const seg = segEls.value[i.value]
    if (!seg) return
    seg.classList.remove('cur', 'done')
    void seg.offsetWidth
    seg.classList.add('cur')
  })
  run(SLIDE_MS)
  syncVideos()
}
function toggle() {
  paused.value = !paused.value
  if (paused.value) {
    clearTimeout(timer)
    left -= Date.now() - start
  } else run(Math.max(left, 300))
  syncVideos()
  syncSound()
}
function toggleSound() {
  muted.value = !muted.value
  syncSound()
}
function onCanplay(n) {
  if (n === i.value) syncVideos()
}
function onError(n) {
  if (n === i.value && slides.length > 1) go(n + 1)
}
function onEnded(n) {
  if (n === i.value) go(n + 1)
}
const onVisibility = () => {
  syncVideos()
  syncSound()
}
onMounted(() => {
  document.addEventListener('visibilitychange', onVisibility)
  observer = new IntersectionObserver(
    ([entry]) => {
      inView.value = !!entry && entry.isIntersecting && entry.intersectionRatio >= 0.35
      syncVideos()
      syncSound()
    },
    { threshold: [0, 0.35, 0.6] },
  )
  if (root.value) observer.observe(root.value)
  run()
  syncVideos()
  if (HERO_AUDIO) {
    fetch(HERO_AUDIO, { method: 'HEAD' })
      .then((r) => {
        const type = (r.headers.get('content-type') || '').toLowerCase()
        hasAudio.value =
          r.ok && (type.startsWith('audio/') || /\.(mp3|m4a|aac|ogg|wav)$/i.test(HERO_AUDIO))
        if (hasAudio.value)
          nextTick(() => {
            bindUnlock()
            syncSound()
          })
      })
      .catch(() => {})
  }
})
onBeforeUnmount(() => {
  clearTimeout(timer)
  document.removeEventListener('visibilitychange', onVisibility)
  observer?.disconnect()
  unbindUnlock()
})
</script>

<template>
  <section id="home" ref="root" class="hero-section">
    <div class="hero-grid container-x">
      <div class="hero-copy">
        <div class="rule" aria-hidden="true" />
        <h1>{{ $t('hero.h1') }}</h1>
        <p class="lead">{{ $t('hero.lead') }}</p>
                <div class="chips">
                  <span v-for="n in 3" :key="n">{{ $t(`hero.pill${n}`) }}</span>
                </div>
        <div class="cta">
          <RouterLink :to="{ path: '/', hash: '#contact' }" class="gold">
            {{ $t('hero.ctaPrimary') }}
            <AppIcon name="arrow" :size="18" class="flip-rtl" />
          </RouterLink>
          <RouterLink :to="{ path: '/', hash: '#services' }" class="ghost">
            {{ $t('hero.ctaSecondary') }}
          </RouterLink>
        </div>
      </div>

      <div class="media" :class="{ paused }" data-v="5">
        <div class="frame">
          <div
            class="stage"
            role="region"
            aria-roledescription="carousel"
            aria-label="Dubai skyline"
          >
            <video
              v-for="(s, n) in slides"
              :key="s.src"
              :ref="(el) => setVideo(el, n)"
              class="slide"
              :class="{ on: n === i }"
              :src="s.src"
              :poster="s.poster"
              :preload="n === i || n === (i + 1) % slides.length ? 'auto' : 'none'"
              muted
              playsinline
              loop
              :aria-label="$t('hero.goTo', { n: n + 1 })"
              @canplay="onCanplay(n)"
              @ended="onEnded(n)"
              @error="onError(n)"
            />
            <audio
              v-if="HERO_AUDIO && hasAudio"
              ref="audio"
              :src="HERO_AUDIO"
              loop
              preload="none"
            />
            <span class="badge">{{ $t('hero.badge') }}</span>
            <div class="bar">
              <div class="segs">
                <button
                  v-for="(_, n) in slides"
                  :key="n"
                  :ref="(el) => setSeg(el, n)"
                  class="seg"
                  :class="{ done: n < i, cur: n === i }"
                  :aria-label="$t('hero.goTo', { n: n + 1 })"
                  @click="go(n)"
                >
                  <i />
                </button>
              </div>
              <div class="btns">
                <button class="ctl" :aria-label="$t('hero.prev')" @click="go(i - 1)">
                  <AppIcon name="prev" :size="16" class="flip-rtl" />
                </button>
                <button
                  class="ctl"
                  :aria-label="paused ? $t('hero.play') : $t('hero.pause')"
                  @click="toggle"
                >
                  <AppIcon :name="paused ? 'play' : 'pause'" :size="16" />
                </button>
                <button class="ctl" :aria-label="$t('hero.next')" @click="go(i + 1)">
                  <AppIcon name="next" :size="16" class="flip-rtl" />
                </button>
                <button
                  class="ctl sound"
                  :class="{ on: !muted }"
                  :aria-label="muted ? $t('hero.unmute') : $t('hero.mute')"
                  :aria-pressed="!muted"
                  @click="toggleSound"
                >
                  <AppIcon :name="muted ? 'mute' : 'volume'" :size="16" />
                </button>
              </div>
            </div>
          </div>
        </div>
        <div class="vans">
          <figure v-for="(v, n) in thumbs" :key="n" class="tv">
            <img :src="v.src" :alt="v.caption" :style="v.style" />
            <!--            <figcaption>{{ v.captidon }}</figcaption>-->
          </figure>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero-grid {
  display: grid;
  max-width: 1258px;
  padding-inline: 40px;
  padding-block: 64px 56px;
  grid-template-columns: 1fr 581px;
  gap: 56px;
  align-items: start;
}
.rule {
  width: 64px;
  height: 4px;
  margin-bottom: 26px;
  border-radius: 4px;
  background: linear-gradient(90deg, var(--ink), var(--gold2));
}
.hero-copy h1 {
  margin: 0 0 28px;
  font: 700 clamp(40px, 4.8vw, 60px) / 1.02 var(--font-display);
  letter-spacing: -0.01em;
}
.lead {
  max-width: 30em;
  margin: 0 0 28px;
  color: var(--mut);
  font-size: 18px;
  line-height: 1.75;
}
.chips {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  margin-bottom: 34px;
}
.chips span {
  padding: 9px 16px;
  border: 1px solid var(--line);
  border-radius: 999px;
  background: var(--sf);
  font-size: 14px;
  font-weight: 500;
}
.cta {
  display: flex;
  gap: 14px;
  flex-wrap: wrap;
}
.cta a {
  display: inline-block;
  border-radius: 999px;
  text-decoration: none;
}
.cta .gold {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 16px 28px;
  color: #1b1405;
  background: linear-gradient(135deg, var(--goldd), var(--gold2));
  font-size: 17px;
  font-weight: 600;
  box-shadow: 0 12px 24px -10px rgba(184, 146, 58, 0.7);
}
.cta .ghost {
  padding: 15px 26px;
  border: 1.5px solid var(--ink);
  color: var(--ink);
  font-size: 17px;
  font-weight: 600;
}
.media {
  --r: 28px;
  position: relative;
  width: 100%;
  container-type: inline-size;
}
.frame {
  position: relative;
  overflow: hidden;
  border-radius: var(--r);
  background: #cfe0f0;
  aspect-ratio: 581/390;
  box-shadow: 0 24px 48px -20px rgba(11, 31, 51, 0.35);
}
.media[data-v='5'] .frame {
  aspect-ratio: 581/372;
}
.stage {
  position: absolute;
  inset: 0;
}
.slide {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: 0;
  transition: opacity 0.6s;
}
.slide.on {
  opacity: 1;
}
.badge {
  position: absolute;
  z-index: 2;
  top: 20px;
  inset-inline-end: 20px;
  display: flex;
  height: 40px;
  align-items: center;
  padding: 0 16px;
  border-radius: 999px;
  background: var(--sf);
  color: var(--ink);
  font-size: 13px;
  font-weight: 600;
  box-shadow: 0 6px 16px -6px rgba(11, 31, 51, 0.35);
}
.bar {
  position: absolute;
  z-index: 2;
  left: 20px;
  right: 20px;
  bottom: 0;
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 44px 20px 18px;
  background: linear-gradient(to top, rgba(11, 31, 51, 0.62), transparent);
}
.segs {
  display: flex;
  flex: 1;
  gap: 6px;
}
.seg {
  position: relative;
  flex: 1;
  height: 4px;
  padding: 0;
  border: 0;
  border-radius: 4px;
  background: rgba(255, 255, 255, 0.4);
  overflow: hidden;
  cursor: pointer;
}
.seg i {
  display: block;
  width: 0;
  height: 100%;
  background: linear-gradient(90deg, var(--goldd), var(--gold2));
}
.seg.done i {
  width: 100%;
}
.seg.cur i {
  animation: fill 5s linear forwards;
}
.media.paused .seg.cur i {
  animation-play-state: paused;
}
@keyframes fill {
  to {
    width: 100%;
  }
}
.btns {
  display: flex;
  gap: 8px;
}
.ctl {
  display: grid;
  width: 36px;
  height: 36px;
  place-items: center;
  padding: 0;
  border: 1px solid rgba(255, 255, 255, 0.55);
  border-radius: 50%;
  background: rgba(11, 31, 51, 0.4);
  backdrop-filter: blur(6px);
  color: #fff;
  cursor: pointer;
}
.ctl:hover {
  background: rgba(11, 31, 51, 0.7);
}
.ctl.sound.on {
  border-color: var(--gold2);
  background: rgba(217, 176, 74, 0.85);
  color: var(--blk);
}
.media[data-v='5'] .bar {
  top: auto;
  left: 32px;
  right: auto;
  bottom: calc(7.5cqw + 22px);
  height: 38px;
  gap: 14px;
  padding: 0 6px 0 18px;
  border: 1px solid rgba(255, 255, 255, 0.22);
  border-radius: 999px;
  background: rgba(11, 31, 51, 0.3);
  backdrop-filter: blur(4px);
}
.media[data-v='5'] .segs {
  flex: none;
  width: 110px;
}
.media[data-v='5'] .ctl {
  width: 28px;
  height: 28px;
  border: 0;
  background: rgba(255, 255, 255, 0.16);
  backdrop-filter: none;
}
.media[data-v='5'] .ctl:hover {
  background: rgba(255, 255, 255, 0.3);
}
.media[data-v='5'] .ctl.sound.on {
  background: var(--gold2);
  color: var(--blk);
}
.vans {
  display: grid;
  gap: 14px;
}
.tv {
  margin: 0;
  overflow: hidden;
  border: 3px solid var(--sf);
  border-radius: 18px;
  background: var(--sf);
  box-shadow:
    0 10px 24px -12px rgba(11, 31, 51, 0.3),
    0 0 0 1px var(--line);
}
.tv img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.tv figcaption {
  display: none;
}
.media[data-v='5'] .vans {
  position: relative;
  z-index: 3;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  margin: -7.5% 0 26px;
  padding: 0 32px;
}
.media[data-v='5'] .tv {
  display: flex;
  flex-direction: column;
  border: 6px solid var(--sf);
  border-radius: 10px;
  aspect-ratio: 4/5;
  box-shadow:
    0 18px 30px -14px rgba(11, 31, 51, 0.5),
    0 2px 6px rgba(11, 31, 51, 0.12);
  transition: transform 0.25s;
}
.media[data-v='5'] .tv img {
  flex: 1;
  min-height: 0;
  height: auto;
  border-radius: 4px;
}
.media[data-v='5'] .tv figcaption {
  display: block;
  flex: none;
  padding: 9px 0 5px;
  color: var(--ink);
  font-size: 12.5px;
  font-weight: 600;
  text-align: center;
}
.media[data-v='5'] .tv:nth-child(1) {
  transform: rotate(-3deg);
}
.media[data-v='5'] .tv:nth-child(2) {
  transform: rotate(1.5deg) translateY(10px);
}
.media[data-v='5'] .tv:nth-child(3) {
  transform: rotate(-2deg);
}
.media[data-v='5'] .tv:hover {
  transform: rotate(0) translateY(-6px);
}
@media (max-width: 1000px) {
  .hero-grid {
    grid-template-columns: 1fr;
    gap: 40px;
  }
  .hero-copy h1 {
    font-size: 48px;
  }
  .media {
    max-width: 581px;
  }
}
@media (max-width: 640px) {
  .hero-grid {
    padding-inline: 20px;
  }
  .hero-copy h1 {
    font-size: 40px;
  }
  .media[data-v='5'] .vans {
    gap: 8px;
    padding: 0 16px;
  }
  .media[data-v='5'] .tv {
    border-width: 4px;
  }
  .media[data-v='5'] .tv figcaption {
    padding-top: 6px;
    font-size: 10.5px;
  }
  .media[data-v='5'] .bar {
    left: 16px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .slide {
    transition: none;
  }
}
</style>
