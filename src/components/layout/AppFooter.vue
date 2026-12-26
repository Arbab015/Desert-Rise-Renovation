<script setup>
import { RouterLink } from 'vue-router'
import { useI18n } from 'vue-i18n'
import AppIcon from '@/components/ui/AppIcon.vue'
import { setLocale } from '@/i18n'
import { services, popularIds } from '@/data/services'
import {
  EMAIL_CONTACT,
  EMAIL_INFO,
  FACEBOOK_URL,
  INSTAGRAM_URL,
  LINKEDIN_URL,
  OFFICE_MAP_EMBED,
  OFFICE_MAP_LINK,
  PHONE_MOBILE,
  PHONE_MOBILE_LABEL,
  PHONE_OFFICE,
  PHONE_OFFICE_LABEL,
  TIKTOK_URL,
  whatsappLink,
} from '@/constants/site'
import logoLight from '@/assets/images/logo-light.webp'

const { locale } = useI18n()
const navLinks = [
  ['home', '/'],
  ['about', '/about'],
  ['team', '/team'],
  ['testimonials', '/testimonials'],
  ['contact', '/contact'],
]
const popular = services.filter((s) => popularIds.includes(s.id))
const desktopServices = services.slice(0, 10)
const tabletServicesA = services.slice(0, 6)
const tabletServicesB = services.slice(6, 12)
</script>

<template>
  <footer class="bg-gradient-to-br from-night via-night to-night-2 text-[15px] text-[#cfc6ad]">
    <div class="h-1 bg-gradient-to-r from-night-2 via-gold to-gold-light" />
    <div
      class="container-x footer-grid grid gap-10 pt-16 pb-14 sm:grid-cols-2 lg:grid-cols-[1.35fr_.8fr_.9fr_1fr_1.15fr]"
    >
      <div class="footer-brand-col sm:col-span-2 lg:col-span-1">
        <div v-reveal class="footer-brand">
          <RouterLink to="/" class="footer-logo-link" aria-label="Desert Rise home">
            <img
              :src="logoLight"
              alt="Desert Rise Renovation"
              class="footer-logo"
              decoding="async"
            />
          </RouterLink>
          <p class="mt-5 max-w-[34ch] leading-7">{{ $t('footer.description') }}</p>
          <div class="footer-lang mt-6 flex flex-wrap gap-2.5">
            <button
              type="button"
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
        <div v-reveal="120" class="footer-follow">
          <p class="follow-label">{{ $t('footer.followUs') }}</p>
          <div class="flex flex-wrap gap-2 sm:gap-3">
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

      <div v-reveal="80" class="footer-nav">
        <h4 class="foot-h">{{ $t('footer.navigation') }}</h4>
        <ul class="foot-list">
          <li v-for="[k, path] in navLinks" :key="k">
            <AppIcon name="chevronRight" :size="12" class="foot-arrow" />
            <RouterLink :to="path">{{ $t(`nav.${k}`) }}</RouterLink>
          </li>
        </ul>
      </div>
      <div v-reveal="140" class="footer-popular">
        <h4 class="foot-h">{{ $t('footer.popular') }}</h4>
        <ul class="foot-list">
          <li v-for="s in popular" :key="s.id">
            <AppIcon name="chevronRight" :size="12" class="foot-arrow" />
            <RouterLink :to="`/services/${s.id}`">{{ $t(`services.items.${s.id}.name`) }}</RouterLink>
          </li>
        </ul>
      </div>
      <div v-reveal="200" class="footer-services">
        <h4 class="foot-h">{{ $t('footer.services') }}</h4>
        <ul class="foot-list services-list services-list-all">
          <li v-for="s in desktopServices" :key="s.id">
            <AppIcon name="chevronRight" :size="12" class="foot-arrow" />
            <RouterLink :to="`/services/${s.id}`">{{ $t(`services.items.${s.id}.name`) }}</RouterLink>
          </li>
        </ul>
        <ul class="foot-list services-list services-list-mobile">
          <li v-for="s in popular" :key="`m-${s.id}`">
            <AppIcon name="chevronRight" :size="12" class="foot-arrow" />
            <RouterLink :to="`/services/${s.id}`">{{ $t(`services.items.${s.id}.name`) }}</RouterLink>
          </li>
        </ul>
        <ul class="foot-list services-list services-list-tablet">
          <li v-for="s in tabletServicesA" :key="`t-${s.id}`">
            <AppIcon name="chevronRight" :size="12" class="foot-arrow" />
            <RouterLink :to="`/services/${s.id}`">{{ $t(`services.items.${s.id}.name`) }}</RouterLink>
          </li>
        </ul>
      </div>
      <div v-reveal="180" class="footer-services-more">
        <h4 class="foot-h">{{ $t('footer.services') }}</h4>
        <ul class="foot-list">
          <li v-for="s in tabletServicesB" :key="`tm-${s.id}`">
            <AppIcon name="chevronRight" :size="12" class="foot-arrow" />
            <RouterLink :to="`/services/${s.id}`">{{ $t(`services.items.${s.id}.name`) }}</RouterLink>
          </li>
        </ul>
      </div>
      <div class="footer-contact-col sm:col-span-2 lg:col-span-1">
        <div v-reveal="240" class="footer-contact">
          <h4 class="foot-h">{{ $t('footer.contact') }}</h4>
          <ul class="foot-list">
            <li dir="ltr" class="text-start">
              <a :href="`tel:${PHONE_MOBILE}`">{{ PHONE_MOBILE_LABEL }}</a>
            </li>
            <li dir="ltr" class="text-start">
              <a :href="`tel:${PHONE_OFFICE}`">{{ PHONE_OFFICE_LABEL }}</a>
            </li>
            <li>
              <a :href="`mailto:${EMAIL_CONTACT}`">{{ EMAIL_CONTACT }}</a>
            </li>
            <li>
              <a :href="`mailto:${EMAIL_INFO}`">{{ EMAIL_INFO }}</a>
            </li>
            <li>
              <a :href="whatsappLink()" target="_blank" rel="noopener">{{
                $t('footer.whatsapp')
              }}</a>
            </li>
          </ul>
        </div>
        <div v-reveal="280" class="footer-location">
          <ul class="foot-list location-list">
            <li class="text-[#9b927a]">{{ $t('contact.locationValue') }}</li>
            <li class="leading-6 text-[#9b927a]">{{ $t('footer.hours') }}</li>
          </ul>

          <div class="footer-map">
            <div class="footer-map-head">
              <span class="footer-map-pin"><AppIcon name="mapPin" :size="15" /></span>
              <span class="footer-map-title">
                <strong>{{ $t('contact.address') }}</strong>
                <span>{{ $t('contact.location') }}</span>
              </span>
              <span class="footer-map-badge">
                <span>Maps</span>
                <AppIcon name="arrowUpRight" :size="13" />
              </span>
            </div>
            <div class="footer-map-canvas">
              <iframe
                :src="OFFICE_MAP_EMBED"
                :title="$t('contact.mapTitle')"
                loading="lazy"
                referrerpolicy="no-referrer-when-downgrade"
                tabindex="-1"
                aria-hidden="true"
              ></iframe>
              <a
                class="footer-map-link"
                :href="OFFICE_MAP_LINK"
                target="_blank"
                rel="noopener noreferrer"
                :aria-label="$t('contact.directions')"
                :title="$t('contact.directions')"
              ></a>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="border-t border-white/10">
      <div class="container-x footer-bottom pe-0 text-sm text-[#b8af96] sm:pe-24">
        <span class="footer-copy">{{ $t('footer.copyright') }}</span>
        <nav class="footer-legal" :aria-label="$t('footer.legal')">
          <RouterLink to="/terms-and-conditions">{{ $t('footer.terms') }}</RouterLink>
          <RouterLink to="/privacy-policy">{{ $t('footer.privacy') }}</RouterLink>
          <RouterLink to="/disclaimer">{{ $t('footer.disclaimer') }}</RouterLink>
        </nav>
        <a
          class="footer-linkedin"
          :href="LINKEDIN_URL"
          target="_blank"
          rel="noopener noreferrer"
          :aria-label="$t('a11y.developedBy')"
          :title="$t('a11y.developedBy')"
        >
          <span>{{ $t('footer.developedBy') }} Arbab Khalid</span>
          <AppIcon name="linkedin" :size="17" />
        </a>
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
  max-width: 100%;
  overflow-wrap: break-word;
  word-break: normal;
  line-height: 1.45;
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
.footer-brand-col,
.footer-contact-col {
  display: flex;
  flex-direction: column;
  min-width: 0;
}
.footer-location {
  margin-top: 20px;
}
.location-list li {
  line-height: 1.6;
}
.foot-arrow {
  display: none;
  flex: none;
  color: var(--gold2);
}
.services-list-mobile,
.services-list-tablet,
.footer-services-more {
  display: none;
}
@media (max-width: 767px) {
  .footer-grid {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    column-gap: 1.25rem;
    row-gap: 1.75rem;
  }
  .footer-brand-col,
  .footer-contact-col {
    display: contents;
  }
  .footer-brand {
    grid-column: 1 / -1;
    grid-row: 1;
  }
  .footer-nav {
    grid-column: 1;
    grid-row: 2;
  }
  .footer-popular {
    display: none;
  }
  .footer-services {
    grid-column: 2;
    grid-row: 2;
  }
  .footer-contact {
    grid-column: 1;
    grid-row: 3;
  }
  .footer-follow {
    grid-column: 2;
    grid-row: 3;
  }
  .footer-location {
    grid-column: 1 / -1;
    grid-row: 4;
    margin-top: 0;
  }
  .services-list-all {
    display: none;
  }
  .services-list-mobile {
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
  .footer-follow {
    --social-size: 40px;
    --social-radius: 11px;
  }
  .location-list li {
    padding-block: 4px;
  }
}
@media (max-width: 420px) {
  .footer-follow {
    --social-size: 36px;
    --social-radius: 10px;
  }
  .foot-list a {
    font-size: 14px;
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
.footer-map {
  margin-top: 20px;
  overflow: hidden;
  border: 1px solid rgb(255 255 255 / 0.14);
  border-radius: 14px;
  background: rgb(255 255 255 / 0.04);
  box-shadow: 0 18px 34px -24px rgb(0 0 0 / 0.7);
}
.footer-map-head {
  display: flex;
  align-items: center;
  gap: 9px;
  padding: 12px 11px;
  background: rgb(255 255 255 / 0.05);
  border-bottom: 1px solid rgb(255 255 255 / 0.1);
}
.footer-map-pin {
  display: grid;
  flex: none;
  place-items: center;
  width: 28px;
  height: 28px;
  border-radius: 8px;
  color: #14110a;
  background: linear-gradient(145deg, var(--gold2), var(--gold));
}
.footer-map-title {
  display: flex;
  flex-direction: column;
  min-width: 0;
  line-height: 1.25;
}
.footer-map-title strong {
  font-size: 12px;
  font-weight: 700;
  color: #fff;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.footer-map-title span {
  font-size: 10.5px;
  color: #9b927a;
}
.footer-map-badge {
  display: inline-flex;
  flex: none;
  align-items: center;
  gap: 3px;
  margin-inline-start: auto;
  padding: 4px 8px;
  border: 1px solid rgb(255 255 255 / 0.18);
  border-radius: 999px;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.02em;
  color: var(--gold2);
}
.footer-map-canvas {
  position: relative;
  height: 152px;
}
.footer-map-canvas iframe {
  display: block;
  width: 100%;
  height: 100%;
  border: 0;
  pointer-events: none;
  filter: saturate(0.9) contrast(1.05);
}
.footer-map-link {
  position: absolute;
  inset: 0;
  z-index: 1;
  border-radius: inherit;
}
.footer-map-link:focus-visible {
  outline: 2px solid var(--gold2);
  outline-offset: -3px;
}
.footer-map:hover {
  border-color: color-mix(in srgb, var(--gold) 55%, transparent);
}
@keyframes footer-pin-pulse {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-2px);
  }
}
.footer-map-pin {
  animation: footer-pin-pulse 2.8s ease-in-out infinite;
}
@media (prefers-reduced-motion: reduce) {
  .footer-map-pin {
    animation: none;
  }
}
.social {
  display: grid;
  place-items: center;
  width: var(--social-size, 52px);
  height: var(--social-size, 52px);
  border-radius: var(--social-radius, 14px);
  transition:
    transform 0.3s,
    box-shadow 0.3s;
}
.social:hover {
  transform: translateY(-4px) rotate(-4deg);
  box-shadow: 0 14px 24px -10px rgb(0 0 0 / 0.6);
}
.footer-legal {
  display: flex;
  flex-wrap: wrap;
  gap: 6px 18px;
}
.footer-legal a {
  color: #b8af96;
  transition: color 0.25s;
}
.footer-legal a:hover {
  color: var(--gold2);
}
.footer-bottom {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  padding-block: 22px;
  text-align: center;
}
.footer-linkedin {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  color: #e8e0c8;
  font-weight: 600;
  transition: color 0.25s;
}
.footer-linkedin:hover {
  color: var(--gold2);
}
@media (min-width: 640px) {
  .footer-bottom {
    display: grid;
    grid-template-columns: 1fr auto 1fr;
    align-items: center;
    gap: 18px;
    text-align: start;
  }
  .footer-copy {
    justify-self: start;
  }
  .footer-legal {
    justify-content: center;
  }
  .footer-linkedin {
    justify-self: end;
  }
}
@media (max-width: 767px) {
  .follow-label {
    margin: 0;
    padding-bottom: 12px;
    position: relative;
    font-size: 14px;
    font-weight: 600;
    line-height: 1.5;
  }
  .follow-label::after {
    content: '';
    position: absolute;
    inset-inline-start: 0;
    bottom: 0;
    width: 36px;
    height: 2px;
    border-radius: 999px;
    background: linear-gradient(90deg, var(--gold), var(--gold-light));
  }
}

/* ===== Tablet + large screen ===== */
@media (min-width: 768px) {
  .footer-contact-col,
  .footer-location {
    display: contents;
  }
  .footer-location > .location-list,
  .footer-location > .footer-map {
    align-self: start;
  }
}

/* Large screen: map Navigation + Popular ke neeche */
@media (min-width: 1024px) {
  .footer-grid {
    grid-template-rows: auto 1fr;
    row-gap: 20px;
  }
  .footer-brand-col {
    grid-column: 1;
    grid-row: 1 / span 2;
  }
  .footer-nav {
    grid-column: 2;
    grid-row: 1;
  }
  .footer-popular {
    grid-column: 3;
    grid-row: 1;
  }
  .footer-services {
    grid-column: 4;
    grid-row: 1 / span 2;
  }
  .footer-contact {
    grid-column: 5;
    grid-row: 1;
  }
  .location-list {
    grid-column: 5;
    grid-row: 2;
  }
  .footer-map {
    grid-column: 2 / span 2;
    grid-row: 2;
    margin-top: 12px;
  }
  .footer-map-canvas {
    height: 190px;
  }
}

/* Tablet */
@media (min-width: 768px) and (max-width: 1023px) {
  .footer-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    column-gap: 2rem;
    row-gap: 0;
  }
  .footer-brand-col,
  .footer-brand {
    display: contents;
  }
  .footer-logo-link {
    grid-column: 1 / span 2;
    grid-row: 1;
    justify-self: start;
    align-self: center;
  }
  .footer-brand > p {
    grid-column: 1 / span 2;
    grid-row: 2;
    align-self: start;
    max-width: 44ch;
    margin-top: 16px;
  }
  .footer-lang {
    grid-column: 3;
    grid-row: 1;
    align-self: center;
    margin-top: 0;
  }
  .footer-follow {
    grid-column: 3;
    grid-row: 2;
    align-self: start;
  }
  .follow-label {
    margin-top: 16px;
  }
  .footer-nav,
  .footer-popular,
  .footer-contact {
    grid-row: 3;
    margin-top: 40px;
  }
  .footer-nav {
    grid-column: 1;
  }
  .footer-popular {
    grid-column: 2;
  }
  .footer-contact {
    grid-column: 3;
  }
  .footer-services {
    grid-column: 1;
    grid-row: 4;
    margin-top: 36px;
  }
  .footer-services-more {
    display: block;
    grid-column: 2;
    grid-row: 4;
    margin-top: 36px;
  }
  .location-list {
    grid-column: 3;
    grid-row: 4;
    margin-top: 20px;
  }
  .services-list-all,
  .services-list-mobile {
    display: none;
  }
  .services-list-tablet {
    display: grid;
  }
  .footer-map {
    grid-column: 1 / -1;
    grid-row: 5;
    margin-top: 36px;
  }
  .footer-map-canvas {
    height: 220px;
  }
}

/* ===== Map fit + side spacing ===== */

/* Tablet + large: iframe hamesha poore box ko bhare */
@media (min-width: 768px) {
  .footer-map-canvas iframe {
    position: absolute;
    inset: 0;
    width: 100% !important;
    height: 100% !important;
    max-width: none;
  }
}

/* Tablet aur chhoti large screen: dono taraf barabar space */
@media (min-width: 768px) and (max-width: 1399px) {
  .footer-grid,
  .footer-bottom {
    padding-inline-start: 2.5rem;
  }
  .footer-grid {
    padding-inline-end: 2.5rem;
  }
}

/* Large screen: map ka bottom baqi columns ke barabar */
@media (min-width: 1024px) {
  .footer-location > .footer-map {
    display: flex;
    flex-direction: column;
    align-self: stretch;
  }
  .footer-map-canvas {
    flex: 1;
    height: auto;
    min-height: 90px;
  }
}

/* ===== Large screen: chhota header, bara map ===== */
@media (min-width: 1024px) {
  .footer-map-head {
    gap: 7px;
    padding: 9px 9px;
  }
  .footer-map-pin {
    width: 22px;
    height: 22px;
    border-radius: 6px;
  }
  .footer-map-title strong {
    font-size: 11px;
  }
  .footer-map-title span {
    font-size: 9.5px;
  }
  .footer-map-badge {
    padding: 2px 7px;
  }
  .footer-map-canvas {
    min-height: 150px;
  }
}

/* ===== Map: har screen par box ko poora bhare ===== */
.footer-map-canvas iframe {
  position: absolute;
  inset: 0;
  width: 100% !important;
  height: 100% !important;
  max-width: none;
}

/* ===== Copyright section ===== */
.footer-bottom {
  font-size: 13px;
  line-height: 1.6;
}
.footer-legal {
  justify-content: center;
}
.footer-linkedin {
  white-space: nowrap;
}
.footer-linkedin :deep(svg) {
  flex: none;
}

/* Mobile aur tablet: sab center mein, ek ke neeche ek */
@media (max-width: 1023px) {
  .footer-bottom {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 10px;
    padding-inline: 1.25rem;
    padding-block: 18px 28px; /* floating buttons ke liye jagah */
    text-align: center;
  }
  .footer-copy {
    max-width: 100%;
    text-wrap: balance;
  }
  .footer-legal {
    gap: 4px 16px;
  }
}
@media (max-width: 767px) {
  .footer-bottom {
    font-size: 12px;
    gap: 8px;
  }
}

/* ===== Large screen: kam top padding, chhota logo ===== */
@media (min-width: 1024px) {
  .footer-grid {
    padding-top: 2.5rem;
  }
  .footer-logo {
    width: min(200px, 100%);
    max-height: 56px;
  }
}
</style>
