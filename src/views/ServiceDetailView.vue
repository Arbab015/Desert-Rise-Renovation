<script setup>
import { useRoute, RouterLink } from 'vue-router'
import AppIcon from '@/components/ui/AppIcon.vue'
import RelatedServices from '@/components/service/RelatedServices.vue'
import ServiceContent from '@/components/service/ServiceContent.vue'
import ServiceExtras from '@/components/service/ServiceExtras.vue'
import ServiceGallery from '@/components/service/ServiceGallery.vue'
import ServiceHero from '@/components/service/ServiceHero.vue'
import ServiceProcess from '@/components/service/ServiceProcess.vue'
import ServiceWhy from '@/components/service/ServiceWhy.vue'
import { services } from '@/data/services'
import { useServiceDetail } from '@/composables/useServiceDetail'
import { EMAIL_CONTACT, PHONE_MOBILE, PHONE_MOBILE_LABEL, whatsappLink } from '@/constants/site'

const route = useRoute()
const {
  activeService,
  otherServices,
  serviceImages,
  serviceName,
  servicePageContent,
  serviceExtrasContent,
  whySectionImage,
  serviceProcessSteps,
  activeImageIndex,
  isLightboxOpen,
  sliderTrackStyle,
  replaceServicePlaceholder,
  showNextImage,
  showPreviousImage,
  goToImage,
  openLightbox,
  closeLightbox,
  onTouchStart,
  onTouchEnd,
  selectServiceForQuote,
} = useServiceDetail(route)
</script>

<template>
  <section v-if="activeService" class="detail">
    <ServiceHero :service="activeService" />

    <div class="container-x content">
      <nav class="service-tabs" :aria-label="$t('nav.services')">
        <RouterLink
          v-for="s in services"
          :key="s.id"
          :to="`/services/${s.id}`"
          class="service-tab"
          :class="{ active: s.id === activeService.id }"
        >
          <AppIcon :name="s.icon" :size="15" />
          <span>{{ $t(`services.items.${s.id}.name`) }}</span>
        </RouterLink>
      </nav>

      <div class="layout">
        <div class="main">
          <ServiceGallery
            :service="activeService"
            :images="serviceImages"
            :active-index="activeImageIndex"
            :track-style="sliderTrackStyle"
            :is-open="isLightboxOpen"
            :name="serviceName"
            @open="openLightbox"
            @next="showNextImage"
            @previous="showPreviousImage"
            @go="goToImage"
            @close="closeLightbox"
            @touch-start="onTouchStart"
            @touch-end="onTouchEnd"
          />

          <ServiceContent :service="activeService" />

          <ServiceWhy
            :service="activeService"
            :content="servicePageContent"
            :image="whySectionImage"
            :name="serviceName"
            :replace="replaceServicePlaceholder"
          />

          <ServiceExtras
            :content="servicePageContent"
            :extras="serviceExtrasContent"
            :replace="replaceServicePlaceholder"
          />

          <ServiceProcess :content="servicePageContent" :steps="serviceProcessSteps" />

          <section class="block">
            <div class="section-head">
              <span class="section-mark" />
              <h2>{{ servicePageContent.faqTitle }}</h2>
            </div>
            <div class="faq-list">
              <details v-for="(f, i) in servicePageContent.faq" :key="f.q" class="faq-item" :open="i === 0">
                <summary>
                  <span>{{ replaceServicePlaceholder(f.q) }}</span>
                  <span class="faq-icon"><AppIcon name="plus" :size="18" /></span>
                </summary>
                <p>{{ replaceServicePlaceholder(f.a) }}</p>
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
              @click="selectServiceForQuote(activeService)"
              >{{ $t('services.getQuote') }}</RouterLink
            >
          </div>
        </div>

        <aside class="side">
          <RelatedServices :services="otherServices" />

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
            <a class="side-contact-btn" :href="`mailto:${EMAIL_CONTACT}`">
              <span class="side-contact-btn-icon mail"><AppIcon name="mail" :size="18" /></span>
              <div>
                <small>{{ $t('contact.email') }}</small>
                <strong>{{ EMAIL_CONTACT }}</strong>
              </div>
            </a>
            </div>
            <RouterLink
              :to="{ path: '/', hash: '#contact' }"
              class="btn btn-gold side-quote-btn"
              @click="selectServiceForQuote(activeService)"
            >
              {{ $t('services.getQuote') }}
            </RouterLink>
          </div>
        </aside>
      </div>
    </div>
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
.main h3 {
  font-size: 22px;
  font-weight: 700;
  margin-bottom: 14px;
}
.block {
  margin-bottom: 42px;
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
.side-card h4 {
  font-size: 20px;
  font-weight: 700;
  margin: 0;
  color: var(--ink);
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
}
@media (max-width: 640px) {
  .service-tab {
    padding: 10px 14px;
    font-size: 12.5px;
  }
}
</style>
