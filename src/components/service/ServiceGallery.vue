<script setup>
import AppIcon from '@/components/ui/AppIcon.vue'

defineProps({
  service: { type: Object, required: true },
  images: { type: Array, required: true },
  activeIndex: { type: Number, required: true },
  trackStyle: { type: Object, required: true },
  isOpen: { type: Boolean, required: true },
  name: { type: String, default: '' },
})

defineEmits(['open', 'next', 'previous', 'go', 'close', 'touch-start', 'touch-end'])
</script>

<template>
  <div class="media-slider">
    <div
      class="media-frame"
      @touchstart.passive="$emit('touch-start', $event)"
      @touchend.passive="$emit('touch-end', $event)"
    >
      <div v-if="images.length" class="media-viewport">
        <div class="media-track" :style="trackStyle">
          <button
            v-for="(serviceImage, imageIndex) in images"
            :key="serviceImage + imageIndex"
            class="media-slide"
            type="button"
            :aria-label="$t('services.detail.preview')"
            @click="$emit('open', imageIndex)"
          >
            <img
              :src="serviceImage"
              :alt="name"
              class="media-main"
              :loading="imageIndex === 0 ? 'eager' : 'lazy'"
              decoding="async"
              draggable="false"
            />
          </button>
        </div>
        <span class="media-zoom" aria-hidden="true"><AppIcon name="plus" :size="18" /></span>
      </div>
      <div v-else class="img-fallback"><AppIcon :name="service.icon" :size="96" /></div>

      <template v-if="images.length > 1">
        <button
          class="media-nav prev"
          type="button"
          :aria-label="$t('reviews.prev')"
          @click="$emit('previous')"
        >
          <AppIcon name="prev" :size="20" />
        </button>
        <button
          class="media-nav next"
          type="button"
          :aria-label="$t('reviews.next')"
          @click="$emit('next')"
        >
          <AppIcon name="next" :size="20" />
        </button>
      </template>
    </div>

    <div v-if="images.length > 1" class="media-dots" aria-label="Image navigation">
      <button
        v-for="(serviceImage, imageIndex) in images"
        :key="'dot-' + imageIndex"
        class="media-dot"
        :class="{ active: imageIndex === activeIndex }"
        type="button"
        :aria-label="`Image ${imageIndex + 1}`"
        :aria-current="imageIndex === activeIndex ? 'true' : undefined"
        @click="$emit('go', imageIndex)"
      />
    </div>
  </div>

  <Teleport to="body">
    <div
      v-if="isOpen"
      class="lightbox"
      role="dialog"
      aria-modal="true"
      :aria-label="$t('services.detail.preview')"
      @click.self="$emit('close')"
    >
      <button
        class="lightbox-close"
        type="button"
        aria-label="Close preview"
        @click="$emit('close')"
      >
        <AppIcon name="close" :size="24" />
      </button>
      <button
        v-if="images.length > 1"
        class="lightbox-nav prev"
        type="button"
        aria-label="Previous image"
        @click="$emit('previous')"
      >
        <AppIcon name="prev" :size="26" />
      </button>
      <figure class="lightbox-figure">
        <img :src="images[activeIndex]" :alt="name" class="lightbox-img" decoding="async" />
        <figcaption v-if="images.length > 1" class="lightbox-cap">
          {{ activeIndex + 1 }} / {{ images.length }}
        </figcaption>
      </figure>
      <button
        v-if="images.length > 1"
        class="lightbox-nav next"
        type="button"
        aria-label="Next image"
        @click="$emit('next')"
      >
        <AppIcon name="next" :size="26" />
      </button>
    </div>
  </Teleport>
</template>

<style scoped>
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
</style>
