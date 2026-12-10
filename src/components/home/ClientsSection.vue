<script setup>
import logoBirchfort from '@/assets/images/Clients logo/Birchfort.png'
import logoMtm from '@/assets/images/Clients logo/MTM Properties.jpeg'
import logoNextNest from '@/assets/images/Clients logo/Next nest.jpeg'

const clients = [
  {
    key: 'birchfort',
    name: 'Birchfort',
    logo: logoBirchfort,
    href: 'https://www.instagram.com/birchfort?lqvp=MTBoMHJ1NHhrNGdhOA==',
    fit: 'contain',
  },
  {
    key: 'nextNest',
    name: 'Next Nest Properties',
    logo: logoNextNest,
    href: 'https://www.instagram.com/next_nest_properties?cnvx=MW9tamkydjFqczE5Zw==',
    fit: 'cover',
  },
  {
    key: 'mtm',
    name: 'MTM Properties L.L.C',
    logo: logoMtm,
    href: 'https://www.instagram.com/mtm_propertiesdxb?dmpr=b3VmbHl6ZXF1c2tn',
    fit: 'cover',
  },
]

const SETS = 2
const REPEAT = 4
</script>

<template>
  <section id="clients" class="section clients-section">
    <div class="container-x">
      <div v-reveal class="clients-head">
        <span class="eyebrow mb-5">{{ $t('clients.eyebrow') }}</span>
        <h2 class="h2">{{ $t('clients.heading') }}</h2>
        <p class="lead mx-auto clients-lead">{{ $t('clients.lead') }}</p>
      </div>
    </div>

    <div v-reveal class="logo-marquee">
      <div class="logo-track">
        <div
          v-for="set in SETS"
          :key="`set-${set}`"
          class="logo-set"
          :inert="set > 1 ? '' : null"
          :aria-hidden="set > 1"
        >
          <template v-for="m in REPEAT" :key="`rep-${m}`">
            <a
              v-for="c in clients"
              :key="`${m}-${c.key}`"
              class="logo-item"
              :class="c.fit"
              :href="c.href"
              target="_blank"
              rel="noopener noreferrer"
              :aria-label="c.name"
              :title="c.name"
              :aria-hidden="m > 1"
              :tabindex="m > 1 ? -1 : undefined"
            >
              <span class="logo-media">
                <img
                  :src="c.logo"
                  :alt="c.name"
                  class="client-logo"
                  :class="c.fit"
                  loading="lazy"
                />
              </span>
              <span class="client-name">{{ c.name }}</span>
            </a>
          </template>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.clients-section {
  position: relative;
  overflow: hidden;
  background:
    radial-gradient(
      ellipse 50% 70% at 50% -10%,
      color-mix(in srgb, var(--gold) 10%, transparent),
      transparent 68%
    ),
    linear-gradient(180deg, var(--bg) 0%, color-mix(in srgb, var(--alt) 45%, var(--bg)) 100%);
  padding-top: 78px;
  padding-bottom: 78px;
}
.clients-head {
  text-align: center;
  margin-bottom: 46px;
}
.clients-head .h2 {
  margin-bottom: 14px;
}
.clients-lead {
  max-width: 620px;
}

.logo-marquee {
  position: relative;
  overflow: hidden;
  padding-block: 8px;
  -webkit-mask-image: linear-gradient(90deg, transparent 0, #000 7%, #000 93%, transparent 100%);
  mask-image: linear-gradient(90deg, transparent 0, #000 7%, #000 93%, transparent 100%);
}
.logo-track {
  display: flex;
  width: max-content;
  animation: logo-scroll 34s linear infinite;
}
.logo-marquee:hover .logo-track {
  animation-play-state: paused;
}
.logo-set {
  display: flex;
  align-items: stretch;
}
.logo-item {
  display: flex;
  flex: none;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 16px;
  min-width: clamp(200px, 20vw, 250px);
  padding: 14px 30px;
  text-decoration: none;
  transition: transform 0.35s ease;
}
.logo-item:hover {
  transform: translateY(-4px);
}
.logo-media {
  display: grid;
  place-items: center;
  width: 100%;
  height: 92px;
}
.client-logo {
  display: block;
  max-width: 180px;
  max-height: 80px;
  width: auto;
  height: auto;
  object-fit: contain;
  filter: grayscale(12%);
  opacity: 0.94;
  transition:
    transform 0.4s ease,
    filter 0.4s ease,
    opacity 0.4s ease;
}
.client-logo.cover {
  width: 82px;
  height: 82px;
  max-width: 82px;
  max-height: 82px;
  object-fit: cover;
  border-radius: 20px;
  box-shadow: 0 10px 22px -14px rgba(0, 0, 0, 0.45);
}
.logo-item:hover .client-logo {
  transform: scale(1.06);
  filter: none;
  opacity: 1;
}
:global([data-theme='dark'] .logo-item.contain .logo-media) {
  width: fit-content;
  height: auto;
  margin-inline: auto;
  padding: 12px 18px;
  border-radius: 18px;
  background: #fff;
  box-shadow: 0 16px 30px -18px rgba(0, 0, 0, 0.7);
}
:global([data-theme='dark'] .logo-item.contain .client-logo) {
  filter: none;
  opacity: 1;
}
.client-name {
  color: var(--ink);
  font-size: 15px;
  font-weight: 700;
  letter-spacing: 0.01em;
  text-align: center;
  line-height: 1.35;
  white-space: nowrap;
  transition: color 0.3s ease;
}
.logo-item:hover .client-name {
  color: var(--gold-dark);
}
:global([data-theme='dark'] .logo-item:hover .client-name) {
  color: var(--gold-light);
}
:global([dir='rtl'] .logo-track) {
  animation-direction: reverse;
}

@keyframes logo-scroll {
  from {
    transform: translateX(-50%);
  }
  to {
    transform: translateX(0);
  }
}

@media (max-width: 700px) {
  .clients-section {
    padding-top: 64px;
    padding-bottom: 64px;
  }
  .clients-head {
    margin-bottom: 34px;
  }
  .logo-item {
    min-width: clamp(170px, 46vw, 220px);
    padding: 12px 22px;
  }
  .logo-media {
    height: 80px;
  }
  .client-logo {
    max-height: 68px;
    max-width: 150px;
  }
  .client-logo.cover {
    width: 72px;
    height: 72px;
    max-width: 72px;
    max-height: 72px;
  }
  .logo-track {
    animation-duration: 26s;
  }
}

@media (prefers-reduced-motion: reduce) {
  .logo-track {
    animation: none;
    transform: translateX(0);
  }
}
</style>
