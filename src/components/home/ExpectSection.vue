<script setup>
import { nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { RouterLink } from 'vue-router'
import AppIcon from '@/components/ui/AppIcon.vue'
import StatCounter from '@/components/ui/StatCounter.vue'
import teamWork from '@/assets/images/Desert Rise Renovation Team at Work.png'
import projectPhoto from '@/assets/images/living room.jpg'

const aboutVideo = '/videos/about-video.mp4'
const aboutVideoThumb = `${aboutVideo}#t=0.1`

const stats = ['years', 'projects', 'specialists', 'support']

const items = [
  ['available', 'clock'],
  ['ontime', 'userCheck'],
  ['skilled', 'shield'],
  ['clean', 'sparkle'],
  ['quotes', 'receipt'],
  ['replies', 'chat'],
]

const pad = (n) => String(n).padStart(2, '0')

const previewOpen = ref(false)
const previewVideo = ref(null)
const preloadVideo = ref(null)
const videoReady = ref(false)
const videoLoading = ref(false)

function openPreview() {
  videoLoading.value = !videoReady.value
  previewOpen.value = true
  nextTick(() => {
    if (previewVideo.value && videoReady.value) previewVideo.value.play().catch(() => { })
  })
}

function markVideoReady() {
  videoReady.value = true
  videoLoading.value = false
  if (previewOpen.value && previewVideo.value) previewVideo.value.play().catch(() => { })
}

function closePreview() {
  previewOpen.value = false
}

function onKeydown(e) {
  if (e.key === 'Escape' && previewOpen.value) closePreview()
}

watch(previewOpen, (open) => {
  document.body.style.overflow = open ? 'hidden' : ''
  if (!open) videoLoading.value = false
  if (!open && previewVideo.value) {
    previewVideo.value.pause()
    previewVideo.value.currentTime = 0
  }
})

onMounted(() => {
  document.addEventListener('keydown', onKeydown)
  if (preloadVideo.value) preloadVideo.value.load()
})
onBeforeUnmount(() => {
  document.removeEventListener('keydown', onKeydown)
  document.body.style.overflow = ''
})
</script>

<template>
  <section id="about" class="section expect">
    <video
      ref="preloadVideo"
      class="video-preload"
      :src="aboutVideo"
      muted
      playsinline
      preload="auto"
      @canplaythrough="markVideoReady"
      @error="videoLoading = false"
    />
    <div class="container-x">
      <div class="expect-top">
        <div v-reveal class="expect-intro">
          <span class="mb-6 block h-1 w-[84px] rounded bg-gradient-to-r from-ink to-gold" />
          <span class="eyebrow eyebrow-dark mb-4">{{ $t('expect.eyebrow') }}</span>
          <h2 class="h2">{{ $t('expect.heading') }}</h2>
          <p class="lead">{{ $t('expect.lead') }}</p>

          <div class="stats">
            <div v-for="k in stats" :key="k" class="stat">
              <strong><StatCounter :value="$t(`pages.about.stats.${k}.value`)" /></strong>
              <span>{{ $t(`pages.about.stats.${k}.label`) }}</span>
            </div>
          </div>

          <RouterLink to="/about" class="btn btn-gold expect-cta">
            {{ $t('expect.cta') }}
            <AppIcon name="arrowUpRight" :size="17" />
          </RouterLink>
        </div>

        <div v-reveal="90" class="expect-media">
          <figure class="video-wrap">
            <button
              type="button"
              class="video-frame"
              :aria-label="$t('expect.watchVideo')"
              @click="openPreview"
            >
              <video
                class="media-video"
                :src="aboutVideoThumb"
                muted
                playsinline
                preload="metadata"
              />
              <span class="video-shade" aria-hidden="true" />
              <span class="video-play" aria-hidden="true">
                <AppIcon name="play" :size="26" />
              </span>
              <span class="video-cap">
                <AppIcon name="userCheck" :size="16" class="cap-ico" />
                {{ $t('expect.teamCaption') }}
              </span>
            </button>
          </figure>

          <div class="photo-row">
            <figure class="photo">
              <img :src="teamWork" :alt="$t('expect.teamCaption')" loading="lazy" decoding="async" />
            </figure>
            <figure class="photo">
              <img :src="projectPhoto" :alt="$t('expect.projectCaption')" loading="lazy" decoding="async" />
            </figure>
          </div>
        </div>
      </div>

      <div class="promises">
        <div v-reveal class="promise-head">
          <span class="promise-label">{{ $t('expect.promiseLabel') }}</span>
        </div>

        <div class="promises-grid">
          <article
            v-for="([key, icon], i) in items"
            :key="key"
            v-reveal="(i % 2) * 70"
            class="promise"
          >
            <span class="promise-tile" :class="i % 2 ? 'tile-gold' : 'tile-night'">
              <AppIcon :name="icon" :size="26" />
              <small class="promise-num" aria-hidden="true">{{ pad(i + 1) }}</small>
            </span>
            <div class="promise-text">
              <h3>{{ $t(`expect.items.${key}.title`) }}</h3>
              <p>{{ $t(`expect.items.${key}.desc`) }}</p>
            </div>
          </article>
        </div>
      </div>
    </div>

    <Teleport to="body">
      <Transition name="video-fade">
        <div
          v-if="previewOpen"
          class="video-lightbox"
          role="dialog"
          aria-modal="true"
          :aria-label="$t('expect.teamCaption')"
          @click.self="closePreview"
        >
          <button
            type="button"
            class="video-lightbox-close"
            :aria-label="$t('expect.closeVideo')"
            @click="closePreview"
          >
            <AppIcon name="close" :size="24" />
          </button>
          <div class="video-lightbox-stage">
            <video
              ref="previewVideo"
              class="video-lightbox-media"
              :src="aboutVideo"
              controls
              playsinline
              @canplay="markVideoReady"
              @playing="videoLoading = false"
              @waiting="videoLoading = true"
            />
            <div v-if="videoLoading" class="video-loader" role="status">
              <span class="video-spinner" aria-hidden="true" />
              <span>{{ $t('expect.loadingVideo') }}</span>
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>
  </section>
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

/* Top: intro + media */
.expect-top {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.05fr);
  align-items: center;
  gap: clamp(30px, 4.5vw, 64px);
}
.expect-intro .h2 {
  margin-bottom: 14px;
}
.expect-intro .lead {
  max-width: 48ch;
}

.stats {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
  margin-top: 30px;
}
.stat {
  padding: 18px 20px;
  border: 1px solid var(--line);
  border-radius: 16px;
  background: linear-gradient(120deg, color-mix(in srgb, var(--gold) 8%, var(--sf)), var(--sf) 76%);
  box-shadow: 0 16px 34px -30px var(--sh);
}
.stat strong {
  display: block;
  font-family: var(--font-display);
  font-size: clamp(26px, 2.4vw, 34px);
  line-height: 1;
  color: var(--goldd);
}
:global([data-theme='dark'] .stat strong) {
  color: var(--gold2);
}
.stat > span {
  display: block;
  margin-top: 6px;
  font-size: 11.5px;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--mut);
}
.expect-cta {
  margin-top: 28px;
}

/* Media composition */
.expect-media {
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.video-wrap {
  margin: 0;
}
.video-frame {
  position: relative;
  display: block;
  width: 100%;
  padding: 0;
  aspect-ratio: 16 / 9;
  overflow: hidden;
  border: 1px solid var(--line);
  border-radius: 20px;
  background: #05080f;
  box-shadow: 0 30px 60px -40px var(--sh);
  cursor: pointer;
}
.media-video {
  display: block;
  width: 100%;
  height: 100%;
  background: #05080f;
  object-fit: cover;
  pointer-events: none;
}
.video-shade {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, transparent 55%, rgb(7 11 22 / 0.7));
  transition: background 0.3s ease;
}
.video-frame:hover .video-shade {
  background: linear-gradient(180deg, rgb(7 11 22 / 0.12), rgb(7 11 22 / 0.55));
}
.video-play {
  position: absolute;
  top: 50%;
  left: 50%;
  z-index: 2;
  display: grid;
  place-items: center;
  width: 66px;
  height: 66px;
  padding-inline-start: 3px;
  border-radius: 50%;
  background: rgb(255 255 255 / 0.92);
  color: #0b1324;
  box-shadow: 0 18px 40px -14px rgb(0 0 0 / 0.7);
  transform: translate(-50%, -50%);
  transition:
    transform 0.3s cubic-bezier(0.22, 1, 0.36, 1),
    background-color 0.3s ease;
}
.video-frame:hover .video-play {
  background: #fff;
  transform: translate(-50%, -50%) scale(1.08);
}
.video-play::after {
  content: '';
  position: absolute;
  inset: -8px;
  border: 2px solid rgb(255 255 255 / 0.5);
  border-radius: inherit;
  animation: video-ping 2.6s cubic-bezier(0.22, 1, 0.36, 1) infinite;
}
.video-cap {
  position: absolute;
  z-index: 2;
  inset-inline-start: 18px;
  bottom: 16px;
  display: inline-flex;
  align-items: center;
  gap: 9px;
  max-width: calc(100% - 36px);
  color: #f3eedd;
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 0.02em;
  text-align: start;
  text-shadow: 0 2px 10px rgb(0 0 0 / 0.6);
}
.cap-ico {
  flex: none;
  color: var(--gold2);
}

.photo-row {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
}
.photo {
  margin: 0;
  aspect-ratio: 16 / 10;
  overflow: hidden;
  border: 1px solid var(--line);
  border-radius: 16px;
  background: var(--tint);
  box-shadow: 0 18px 40px -34px var(--sh);
}
.photo img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.7s cubic-bezier(0.2, 0.8, 0.2, 1);
}
.photo:hover img {
  transform: scale(1.06);
}

/* Promises: 01–06 */
.promises {
  margin-top: clamp(46px, 5vw, 72px);
}
.promise-head {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 6px;
}
.promise-label {
  flex: none;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--goldd);
}
:global([data-theme='dark'] .promise-label) {
  color: var(--gold2);
}
.promise-head::after {
  content: '';
  flex: 1;
  height: 1px;
  background: var(--line);
}

.promises-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  column-gap: clamp(28px, 4vw, 56px);
}
.promise {
  display: flex;
  gap: 18px;
  padding: 24px 0;
  border-top: 1px solid var(--line);
  transition: border-color 0.3s ease;
}
.promise:hover {
  border-color: var(--gold);
}
.promise-tile {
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
.promise:hover .promise-tile {
  transform: translateY(-5px) rotate(-6deg) scale(1.06);
}
.promise-num {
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
[dir='rtl'] .promise-num {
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
.promise-text h3 {
  margin: 0 0 4px;
  font-size: 19px;
  font-weight: 700;
  line-height: 1.25;
  color: var(--ink);
  transition: color 0.3s ease;
}
.promise:hover .promise-text h3 {
  color: var(--goldd);
}
:global([data-theme='dark'] .promise:hover .promise-text h3) {
  color: var(--gold2);
}
.promise-text p {
  margin: 0;
  font-size: 15px;
  line-height: 1.6;
  color: var(--mut);
}

.video-lightbox {
  position: fixed;
  inset: 0;
  z-index: 1200;
  display: grid;
  place-items: center;
  padding: clamp(16px, 4vw, 56px);
  background: rgb(6 8 14 / 0.94);
  backdrop-filter: blur(6px);
}
.video-preload {
  position: fixed;
  width: 1px;
  height: 1px;
  opacity: 0;
  pointer-events: none;
}
.video-lightbox-stage {
  position: relative;
  display: grid;
  place-items: center;
  width: min(1100px, 100%);
}
.video-lightbox-media {
  display: block;
  width: 100%;
  max-height: calc(100vh - 120px);
  border-radius: 16px;
  background: #000;
  box-shadow: 0 40px 90px -30px rgb(0 0 0 / 0.9);
  outline: 1px solid rgb(255 255 255 / 0.12);
}
.video-loader {
  position: absolute;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 16px;
  border: 1px solid rgb(255 255 255 / 0.16);
  border-radius: 999px;
  background: rgb(6 8 14 / 0.82);
  color: #fff;
  font-size: 13px;
  font-weight: 600;
}
.video-spinner {
  width: 18px;
  height: 18px;
  border: 2px solid rgb(255 255 255 / 0.25);
  border-top-color: var(--gold2);
  border-radius: 50%;
  animation: video-spin 0.8s linear infinite;
}
@keyframes video-spin {
  to {
    transform: rotate(360deg);
  }
}
.video-lightbox-close {
  position: absolute;
  top: 16px;
  inset-inline-end: 16px;
  display: grid;
  place-items: center;
  width: 46px;
  height: 46px;
  border: 0;
  border-radius: 14px;
  background: rgb(255 255 255 / 0.12);
  color: #fff;
  cursor: pointer;
  transition: background-color 0.2s;
}
.video-lightbox-close:hover,
.video-lightbox-close:focus-visible {
  background: rgb(255 255 255 / 0.24);
}
.video-fade-enter-active,
.video-fade-leave-active {
  transition: opacity 0.25s ease;
}
.video-fade-enter-from,
.video-fade-leave-to {
  opacity: 0;
}

@keyframes video-ping {
  0% {
    opacity: 0.6;
    transform: scale(1);
  }
  70%,
  100% {
    opacity: 0;
    transform: scale(1.5);
  }
}

@media (max-width: 1080px) {
  .promises-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
@media (max-width: 980px) {
  .expect-top {
    grid-template-columns: 1fr;
  }
}
@media (max-width: 760px) {
  .promises-grid {
    grid-template-columns: 1fr;
  }
}
@media (max-width: 520px) {
  .stats {
    gap: 10px;
  }
  .stat {
    padding: 15px 16px;
  }
  .video-play {
    width: 54px;
    height: 54px;
  }
  .video-cap {
    inset-inline-start: 14px;
    bottom: 12px;
    font-size: 12px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .video-play::after,
  .video-spinner {
    animation: none;
  }
  .video-fade-enter-active,
  .video-fade-leave-active {
    transition: none;
  }
}
</style>
