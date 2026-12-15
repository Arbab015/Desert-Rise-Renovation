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
const VAN_MS = 3000
const slides = HERO_SLIDES
const thumbs = [
  [van1, { objectPosition: '62% 50%' }],
  [van2, {}],
  [van3, {}],
].map(([src, style], i) => ({ src, style, caption: t(`hero.pill${i + 1}`) }))

// Van cards: 0 = center, 1 = right, 2 = left
const front = ref(1)
const vanPos = (n) => (n - front.value + thumbs.length) % thumbs.length
let vanTimer

const root = ref(null)
const i = ref(0)
const paused = ref(false)
const muted = ref(false)
const inView = ref(true)
const segEls = ref([])
const videoEls = ref([])
const audio = ref(null)
const hasAudio = ref(false)
const audioUnlocked = ref(false)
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
    if (n === i.value && !paused.value && !document.hidden) v.play().catch(() => { })
    else v.pause()
  })
}
const syncSound = () => {
  const a = audio.value
  if (!a) return
  const shouldPlay = !muted.value && inView.value && !paused.value && !document.hidden
  if (shouldPlay) {
    if (audioUnlocked.value) a.muted = false
    const p = a.play()
    if (p && typeof p.catch === 'function') p.catch(() => bindUnlock())
  } else {
    a.pause()
  }
}
const unlock = (e) => {
  if (muted.value || !inView.value) return
  if (e?.target?.closest?.('.ctl.sound')) return
  audioUnlocked.value = true
  syncSound()
  if (audio.value && !audio.value.paused && !audio.value.muted) unbindUnlock()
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
function go(n, restartAudio = false) {
  i.value = (n + slides.length) % slides.length
  const v = videoEls.value[i.value]
  if (v) v.currentTime = 0
  if (restartAudio && audio.value) {
    try {
      audio.value.currentTime = 0
    } catch {
      // ignore: audio metadata may not be ready yet
    }
    syncSound()
  }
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
  if (!muted.value) audioUnlocked.value = true
  syncSound()
  if (!muted.value && audio.value && !audio.value.paused && !audio.value.muted) unbindUnlock()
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
  vanTimer = setInterval(() => {
    if (!document.hidden) front.value = (front.value + 1) % thumbs.length
  }, VAN_MS)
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
      .catch(() => { })
  }
})
onBeforeUnmount(() => {
  clearTimeout(timer)
  clearInterval(vanTimer)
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
          <div class="stage" role="region" aria-roledescription="carousel" aria-label="Dubai skyline">
            <video v-for="(s, n) in slides" :key="s.src" :ref="(el) => setVideo(el, n)" class="slide"
              :class="{ on: n === i }" :src="s.src" :poster="s.poster"
              :preload="n === i || n === (i + 1) % slides.length ? 'auto' : 'none'" muted playsinline loop
              :aria-label="$t('hero.goTo', { n: n + 1 })" @canplay="onCanplay(n)" @ended="onEnded(n)"
              @error="onError(n)" />
            <audio v-if="HERO_AUDIO && hasAudio" ref="audio" :src="HERO_AUDIO" loop muted
              preload="auto" />
            <span class="badge">{{ $t('hero.badge') }}</span>
            <div class="bar">
              <div class="segs">
                <button v-for="(_, n) in slides" :key="n" :ref="(el) => setSeg(el, n)" class="seg"
                  :class="{ done: n < i, cur: n === i }" :aria-label="$t('hero.goTo', { n: n + 1 })" @click="go(n, true)">
                  <i />
                </button>
              </div>
              <div class="btns">
                <button class="ctl" :aria-label="$t('hero.prev')" @click="go(i - 1, true)">
                  <AppIcon name="prev" :size="16" class="flip-rtl" />
                </button>
                <button class="ctl" :aria-label="paused ? $t('hero.play') : $t('hero.pause')" @click="toggle">
                  <AppIcon :name="paused ? 'play' : 'pause'" :size="16" />
                </button>
                <button class="ctl" :aria-label="$t('hero.next')" @click="go(i + 1, true)">
                  <AppIcon name="next" :size="16" class="flip-rtl" />
                </button>
                <button class="ctl sound" :class="{ on: !muted }"
                  :aria-label="muted ? $t('hero.unmute') : $t('hero.mute')" :aria-pressed="!muted" @click="toggleSound">
                  <AppIcon :name="muted ? 'mute' : 'volume'" :size="16" />
                </button>
              </div>
            </div>
          </div>
        </div>
        <div class="vans">
          <figure v-for="(v, n) in thumbs" :key="n" class="tv" :class="`pos-${vanPos(n)}`">
            <div class="card">
              <img :src="v.src" :alt="v.caption" :style="v.style" />
            </div>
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
  grid-template-columns: minmax(0, 1fr) 581px;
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
  background-image: linear-gradient(135deg, var(--goldd), var(--gold) 45%, var(--gold2));
  background-size: 200% 100%;
  font-size: 17px;
  font-weight: 600;
  box-shadow: 0 12px 24px -10px rgba(184, 146, 58, 0.7);
  transition:
    transform 0.28s ease,
    box-shadow 0.28s ease,
    background-position 0.45s ease;
}

.cta .gold :deep(svg) {
  transition: transform 0.28s ease;
}

.cta .gold:hover {
  transform: translateY(-3px);
  background-position: 100% 0;
  box-shadow: 0 18px 32px -12px rgba(184, 146, 58, 0.85);
}

.cta .gold:hover :deep(svg) {
  transform: translateX(4px);
}

[dir='rtl'] .cta .gold:hover :deep(svg) {
  transform: scaleX(-1) translateX(4px);
}

.cta .ghost {
  padding: 15px 26px;
  border: 1.5px solid var(--ink);
  color: var(--ink);
  font-size: 17px;
  font-weight: 600;
  transition:
    transform 0.28s ease,
    background-color 0.28s ease,
    border-color 0.28s ease,
    color 0.28s ease,
    box-shadow 0.28s ease;
}

.cta .ghost:hover {
  transform: translateY(-3px);
  border-color: var(--gold);
  background: color-mix(in srgb, var(--gold) 15%, transparent);
  color: var(--ink);
  box-shadow: 0 18px 30px -18px rgba(11, 31, 51, 0.4);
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
  aspect-ratio: 581/372;
  box-shadow: 0 24px 48px -20px rgba(11, 31, 51, 0.35);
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
  left: 32px;
  bottom: calc(7.5cqw + 10px);
  display: flex;
  height: 38px;
  align-items: center;
  gap: 14px;
  padding: 0 6px 0 18px;
  border: 1px solid rgba(255, 255, 255, 0.22);
  border-radius: 999px;
  background: rgba(11, 31, 51, 0.3);
  backdrop-filter: blur(4px);
}

.segs {
  display: flex;
  width: 110px;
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
  width: 28px;
  height: 28px;
  place-items: center;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.16);
  color: #fff;
  cursor: pointer;
}

.ctl:hover {
  background: rgba(255, 255, 255, 0.3);
}

.ctl.sound.on {
  background: var(--gold2);
  color: var(--blk);
}

/* Classic van stack: sides sit 10% under the center card */
.vans {
  position: relative;
  z-index: 3;
  aspect-ratio: 100 / 41;
  margin: -7.5% 32px 26px;
  perspective: 900px;
}

.tv {
  position: absolute;
  top: 0;
  left: 34.5%;
  width: 31%;
  aspect-ratio: 4/5;
  margin: 0;
  transition:
    transform 0.8s cubic-bezier(0.4, 0, 0.2, 1),
    filter 0.8s;
}

.tv.pos-0 {
  z-index: 3;
  transform: translateX(0) scale(1);
}

.tv.pos-1 {
  z-index: 1;
  transform: translateX(86%) scale(0.9);
  filter: blur(2px) brightness(0.92);
}

.tv.pos-2 {
  z-index: 1;
  transform: translateX(-86%) scale(0.9);
  filter: blur(2px) brightness(0.92);
}

.card {
  width: 100%;
  height: 100%;
  box-sizing: border-box;
  padding: 6px;
  /* border: 1px solid var(--gold2); */
  border-radius: 10px;
  background: var(--sf);
  box-shadow:
    0 18px 30px -14px rgba(11, 31, 51, 0.5),
    0 2px 6px rgba(11, 31, 51, 0.12);
}

.tv.pos-0 .card {
  animation: flip 0.9s ease-in-out;
}

.card img {
  display: block;
  width: 100%;
  height: 100%;
  box-sizing: border-box;
  border: 1px solid var(--gold2);
  border-radius: 5px;
  object-fit: cover;
}

@keyframes flip {
  from {
    transform: rotateY(0);
  }

  to {
    transform: rotateY(360deg);
  }
}

@media (max-width: 1000px) {
  .hero-grid {
    grid-template-columns: minmax(0, 1fr);
    gap: 40px;
  }

  .hero-copy h1 {
    font-size: 48px;
  }

  .media {
    max-width: 581px;
    justify-self: center;
  }
}

@media (max-width: 640px) {
  .hero-grid {
    padding-inline: 20px;
    padding-block: 36px 32px;
    gap: 30px;
  }

  .hero-copy h1 {
    margin-bottom: 18px;
    font-size: clamp(30px, 10vw, 40px);
  }

  .lead {
    margin-bottom: 20px;
    font-size: 16px;
  }

  .chips {
    gap: 8px;
    margin-bottom: 22px;
  }

  .chips span {
    padding: 7px 12px;
    font-size: 12.5px;
  }

  .cta {
    gap: 8px;
  }

  .cta .gold {
    gap: 6px;
    padding: 10px 16px;
    font-size: 13.5px;
  }

  .cta .ghost {
    padding: 9px 15px;
    font-size: 13.5px;
  }

  .cta .gold :deep(svg) {
    width: 14px;
    height: 14px;
  }

  .badge {
    top: 10px;
    inset-inline-end: 10px;
    height: 24px;
    padding: 0 8px;
    font-size: 9px;
    letter-spacing: 0.03em;
  }

  .bar {
    left: 10px;
    height: 32px;
    gap: 8px;
    padding: 0 4px 0 10px;
  }

  .segs {
    width: 72px;
    gap: 4px;
  }

  .seg {
    height: 3px;
  }

  .btns {
    gap: 4px;
  }

  .ctl {
    width: 24px;
    height: 24px;
  }

  .ctl :deep(svg) {
    width: 13px;
    height: 13px;
  }

  .vans {
    margin-inline: 12px;
  }

  .card {
    padding: 4px;
  }

  .bar {
    left: 16px;
  }
}

@media (max-width: 420px) {
  .bar {
    left: 8px;
    height: 30px;
    gap: 6px;
    padding: 0 4px 0 8px;
  }

  .segs {
    width: 56px;
  }

  .btns {
    gap: 3px;
  }

  .ctl {
    width: 22px;
    height: 22px;
  }

  .ctl :deep(svg) {
    width: 12px;
    height: 12px;
  }
}

@media (prefers-reduced-motion: reduce) {

  .slide,
  .tv {
    transition: none;
  }

  .tv.pos-0 .card {
    animation: none;
  }
}
</style>
