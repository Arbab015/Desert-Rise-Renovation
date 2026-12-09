<script setup>
import { RouterLink } from 'vue-router'
import { useI18n } from 'vue-i18n'
import AppIcon from '@/components/ui/AppIcon.vue'
import { setLocale } from '@/i18n'
import { services, popularIds } from '@/data/services'
import {
  EMAIL,
  FACEBOOK_URL,
  INSTAGRAM_URL,
  PHONE_MOBILE,
  PHONE_MOBILE_LABEL,
  PHONE_OFFICE,
  PHONE_OFFICE_LABEL,
  TIKTOK_URL,
  whatsappLink,
} from '@/constants/site'
import logoLight from '@/assets/images/logo-light.png'

const { locale } = useI18n()
const navLinks = [
  ['home', '#home'],
  ['about', '#about'],
  ['services', '#services'],
  ['team', '#team'],
  ['process', '#process'],
  ['reviews', '#reviews'],
  ['contact', '#contact'],
]
const popular = services.filter((s) => popularIds.includes(s.id))
</script>

<template>
  <footer class="bg-gradient-to-br from-night via-night to-night-2 text-[15px] text-[#cfc6ad]">
    <div class="h-1 bg-gradient-to-r from-night-2 via-gold to-gold-light" />
    <div
      class="container-x footer-grid grid gap-10 pt-16 pb-14 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr_1.2fr]"
    >
      <div v-reveal class="footer-brand sm:col-span-2 lg:col-span-1">
        <RouterLink to="/" class="footer-logo-link" aria-label="Desert Rise home">
          <img :src="logoLight" alt="Desert Rise Renovation" class="footer-logo" decoding="async" />
        </RouterLink>
        <p class="mt-5 max-w-[34ch] leading-7">{{ $t('footer.description') }}</p>
        <div class="mt-6 flex flex-wrap gap-2.5">
          <button
            v-for="l in [
              ['en', 'English'],
              ['ar', 'العربية'],
            ]"
            :key="l[0]"
            class="lang-pill"
            :class="{ on: locale === l[0] }"
            @click="setLocale(l[0])"
          >
            {{ l[1] }}
          </button>
        </div>
      </div>

      <div v-reveal="80" class="footer-nav">
        <h4 class="foot-h">{{ $t('footer.navigation') }}</h4>
        <ul class="foot-list">
          <li v-for="[k, h] in navLinks" :key="k">
            <AppIcon name="chevronRight" :size="12" class="foot-arrow" />
            <RouterLink :to="{ path: '/', hash: h }">{{ $t(`nav.${k}`) }}</RouterLink>
          </li>
        </ul>
      </div>
      <div v-reveal="160" class="footer-services">
        <h4 class="foot-h">{{ $t('footer.services') }}</h4>
        <ul class="foot-list desktop-only">
          <li>
            <RouterLink :to="{ path: '/', hash: '#services' }">{{
              $t('services.tabs.all')
            }}</RouterLink>
          </li>
        </ul>
        <ul class="foot-list mobile-only">
          <li v-for="s in services" :key="s.id">
            <AppIcon name="chevronRight" :size="12" class="foot-arrow" />
            <RouterLink :to="`/services/${s.id}`">{{
              $t(`services.items.${s.id}.name`)
            }}</RouterLink>
          </li>
        </ul>
      </div>
      <div v-reveal="240" class="footer-popular">
        <h4 class="foot-h">{{ $t('footer.popular') }}</h4>
        <ul class="foot-list">
          <li v-for="s in popular" :key="s.id">
            <RouterLink :to="{ path: '/', hash: '#services' }">{{
              $t(`services.items.${s.id}.name`)
            }}</RouterLink>
          </li>
        </ul>
      </div>
      <div v-reveal="320" class="footer-contact">
        <h4 class="foot-h">{{ $t('footer.contact') }}</h4>
        <ul class="foot-list">
          <li dir="ltr" class="text-start">
            <a :href="`tel:${PHONE_MOBILE}`">{{ PHONE_MOBILE_LABEL }}</a>
          </li>
          <li dir="ltr" class="text-start">
            <a :href="`tel:${PHONE_OFFICE}`">{{ PHONE_OFFICE_LABEL }}</a>
          </li>
          <li>
            <a :href="`mailto:${EMAIL}`">{{ EMAIL }}</a>
          </li>
          <li>
            <a :href="whatsappLink()" target="_blank" rel="noopener">{{ $t('footer.whatsapp') }}</a>
          </li>
          <li class="text-[#9b927a]">{{ $t('contact.locationValue') }}</li>
          <li class="leading-6 text-[#9b927a]">{{ $t('footer.hours') }}</li>
        </ul>
        <p class="follow-label">{{ $t('footer.followUs') }}</p>
        <div class="flex flex-wrap gap-3">
          <a
            :href="FACEBOOK_URL"
            target="_blank"
            rel="noopener"
            class="social bg-[#1877F2] text-white"
            :aria-label="$t('a11y.facebook')"
            ><AppIcon name="facebook"
          /></a>
          <a
            :href="INSTAGRAM_URL"
            target="_blank"
            rel="noopener"
            class="social bg-gradient-to-br from-[#f58529] via-[#dd2a7b] to-[#515bd4] text-white"
            :aria-label="$t('a11y.instagram')"
            ><AppIcon name="instagram"
          /></a>
          <a
            :href="TIKTOK_URL"
            target="_blank"
            rel="noopener"
            class="social bg-[#111827] text-white ring-1 ring-white/15"
            :aria-label="$t('a11y.tiktok')"
            ><AppIcon name="tiktok"
          /></a>
        </div>
      </div>
    </div>
    <div class="border-t border-white/10">
      <div
        class="container-x flex flex-wrap justify-between gap-4 py-6 pe-0 text-sm text-[#b8af96] sm:pe-24"
      >
        <span>{{ $t('footer.copyright') }}</span
        ><span>{{ $t('footer.tagline') }}</span>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer-logo-link {
  display: inline-flex;
  align-items: center;
  max-width: 100%;
}
.footer-logo {
  display: block;
  width: min(240px, 100%);
  height: auto;
  max-height: 72px;
  object-fit: contain;
  object-position: left center;
  filter: drop-shadow(0 8px 18px rgba(0, 0, 0, 0.18));
}
[dir='rtl'] .footer-logo {
  object-position: right center;
}
.foot-h {
  margin-bottom: 20px;
  font-size: 14px;
  font-weight: 600;
  color: #fff;
}
.foot-list {
  display: grid;
  gap: 12px;
  list-style: none;
  padding: 0;
  margin: 0;
}
.foot-list li {
  min-width: 0;
}
.foot-list a {
  display: inline-block;
  min-width: 0;
  overflow-wrap: anywhere;
  color: #e8e0c8;
  transition:
    color 0.25s,
    transform 0.25s;
}
.foot-list a:hover {
  color: var(--gold2);
  transform: translateX(5px);
}
[dir='rtl'] .foot-list a:hover {
  transform: translateX(-5px);
}
.foot-arrow {
  display: none;
  flex: none;
  color: var(--gold2);
}
.mobile-only {
  display: none;
}
@media (max-width: 767px) {
  .footer-grid {
    grid-template-columns: 1fr 1fr;
    column-gap: 1.25rem;
    row-gap: 1.5rem;
  }
  .footer-brand {
    grid-column: 1 / -1;
  }
  .footer-nav {
    grid-column: 1;
    grid-row: 2;
  }
  .footer-contact {
    grid-column: 1;
    grid-row: 3;
  }
  .footer-services {
    grid-column: 2;
    grid-row: 2 / span 2;
  }
  .footer-popular,
  .desktop-only {
    display: none;
  }
  .mobile-only {
    display: grid;
  }
  .foot-h {
    margin-bottom: 0;
    padding-bottom: 12px;
    position: relative;
  }
  .foot-h::after {
    content: '';
    position: absolute;
    inset-inline-start: 0;
    bottom: 0;
    width: 36px;
    height: 2px;
    border-radius: 999px;
    background: linear-gradient(90deg, var(--gold), var(--gold-light));
  }
  .foot-list {
    gap: 0;
  }
  .foot-list li {
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 8px 0;
  }
  .foot-list li:first-child {
    padding-top: 0;
  }
  .foot-arrow {
    display: block;
  }
}
.lang-pill {
  padding: 9px 18px;
  border: 1px solid rgb(255 255 255 / 0.25);
  border-radius: 999px;
  background: transparent;
  color: #fff;
  font-weight: 500;
  cursor: pointer;
  transition: 0.25s;
}
.lang-pill:hover {
  border-color: var(--gold);
}
.lang-pill.on {
  background: #fff;
  color: var(--blk);
  border-color: #fff;
}
.follow-label {
  margin: 22px 0 12px;
  font-size: 14px;
  font-weight: 600;
  color: #fff;
}
.social {
  display: grid;
  place-items: center;
  width: 52px;
  height: 52px;
  border-radius: 14px;
  transition:
    transform 0.3s,
    box-shadow 0.3s;
}
.social:hover {
  transform: translateY(-4px) rotate(-4deg);
  box-shadow: 0 14px 24px -10px rgb(0 0 0 / 0.6);
}
</style>
