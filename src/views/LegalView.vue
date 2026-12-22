<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import PageHero from '@/components/layout/PageHero.vue'
import AppIcon from '@/components/ui/AppIcon.vue'
import { legalContent } from '@/data/legalContent'
import { EMAIL_CONTACT, EMAIL_INFO, PHONE_MOBILE, PHONE_MOBILE_LABEL, whatsappLink } from '@/constants/site'

const route = useRoute()
const { locale } = useI18n()

const content = computed(() => {
  const key = route.meta.legalKey || 'terms'
  const lang = locale.value === 'ar' ? 'ar' : 'en'
  return legalContent[lang][key] ?? legalContent.en[key]
})

const crumbs = computed(() => [{ label: content.value.title }])
</script>

<template>
  <div>
    <PageHero
      :eyebrow="content.eyebrow"
      :title="content.title"
      :lead="content.lead"
      :breadcrumb="crumbs"
    />

    <section class="section legal-main">
      <div class="container-x legal-grid">
        <aside v-reveal class="legal-aside">
          <div class="legal-meta">
            <span class="legal-meta-icon"><AppIcon name="shield" :size="18" /></span>
            <span>{{ content.updated }}</span>
          </div>
          <nav class="legal-toc" :aria-label="content.title">
            <a v-for="(s, i) in content.sections" :key="i" :href="`#legal-sec-${i}`">
              {{ s.title }}
            </a>
          </nav>
        </aside>

        <article class="legal-body">
          <section
            v-for="(s, i) in content.sections"
            :id="`legal-sec-${i}`"
            :key="i"
            v-reveal="Math.min(i * 30, 120)"
            class="legal-section"
          >
            <h2>{{ s.title }}</h2>
            <p v-for="(p, j) in s.body" :key="j">{{ p }}</p>
          </section>

          <div v-reveal class="legal-contact">
            <h2>{{ content.contactTitle }}</h2>
            <p>{{ content.contactText }}</p>
            <div class="legal-contact-links">
              <a :href="`tel:${PHONE_MOBILE}`">
                <AppIcon name="phone" :size="16" />
                <span dir="ltr">{{ PHONE_MOBILE_LABEL }}</span>
              </a>
            <a :href="`mailto:${EMAIL_CONTACT}`">
              <AppIcon name="mail" :size="18" />
              <span>{{ EMAIL_CONTACT }}</span>
            </a>
            <a :href="`mailto:${EMAIL_INFO}`">
              <AppIcon name="mail" :size="18" />
              <span>{{ EMAIL_INFO }}</span>
            </a>
              <a :href="whatsappLink()" target="_blank" rel="noopener">
                <AppIcon name="whatsapp" :size="16" />
                <span>{{ $t('footer.whatsapp') }}</span>
              </a>
            </div>
          </div>
        </article>
      </div>
    </section>
  </div>
</template>

<style scoped>
.legal-main {
  background: var(--bg);
}
.legal-grid {
  display: grid;
  grid-template-columns: minmax(0, 268px) minmax(0, 1fr);
  align-items: start;
  gap: clamp(28px, 4vw, 60px);
}
.legal-aside {
  position: sticky;
  top: 96px;
  display: grid;
  gap: 18px;
}
.legal-meta {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 12px 16px;
  border: 1px solid var(--line);
  border-radius: 14px;
  background: var(--sf);
  font-size: 13px;
  font-weight: 600;
  color: var(--mut);
  box-shadow: 0 16px 34px -32px var(--sh);
}
.legal-meta-icon {
  display: grid;
  place-items: center;
  width: 32px;
  height: 32px;
  border-radius: 9px;
  color: var(--gold2);
  background: linear-gradient(135deg, var(--blk2), var(--blk));
}
.legal-toc {
  display: grid;
  gap: 2px;
  padding: 14px;
  border: 1px solid var(--line);
  border-radius: 16px;
  background: var(--sf);
  box-shadow: 0 16px 34px -32px var(--sh);
}
.legal-toc a {
  display: block;
  padding: 8px 10px;
  border-radius: 9px;
  font-size: 13.5px;
  line-height: 1.5;
  color: var(--mut);
  transition:
    color 0.2s ease,
    background-color 0.2s ease;
}
.legal-toc a:hover {
  color: var(--ink);
  background: color-mix(in srgb, var(--gold) 12%, transparent);
}
.legal-body {
  min-width: 0;
}
.legal-section {
  scroll-margin-top: 96px;
  padding-bottom: 26px;
  margin-bottom: 26px;
  border-bottom: 1px solid var(--line);
}
.legal-section:last-of-type {
  border-bottom: 0;
}
.legal-section h2 {
  margin: 0 0 14px;
  font-size: clamp(19px, 2.1vw, 24px);
  line-height: 1.25;
  color: var(--ink);
}
.legal-section p {
  max-width: 74ch;
  margin: 0 0 14px;
  font-size: 15.5px;
  line-height: 1.85;
  color: var(--mut);
}
.legal-section p:last-child {
  margin-bottom: 0;
}
.legal-contact {
  scroll-margin-top: 96px;
  padding: clamp(24px, 3.5vw, 36px);
  border: 1px solid color-mix(in srgb, var(--gold) 45%, var(--line));
  border-radius: 22px;
  background:
    radial-gradient(
      ellipse 60% 130% at 100% 0%,
      color-mix(in srgb, var(--gold) 14%, transparent),
      transparent 60%
    ),
    linear-gradient(135deg, color-mix(in srgb, var(--gold) 6%, var(--sf)), var(--sf));
  box-shadow: 0 26px 54px -40px var(--sh);
}
.legal-contact h2 {
  margin: 0 0 10px;
  font-size: clamp(20px, 2.3vw, 26px);
  color: var(--ink);
}
.legal-contact p {
  max-width: 64ch;
  margin: 0 0 20px;
  font-size: 15px;
  line-height: 1.75;
  color: var(--mut);
}
.legal-contact-links {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}
.legal-contact-links a {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 11px 18px;
  border: 1px solid var(--line);
  border-radius: 999px;
  background: var(--sf);
  font-size: 14px;
  font-weight: 600;
  color: var(--ink);
  overflow-wrap: anywhere;
  transition:
    border-color 0.25s ease,
    transform 0.25s ease,
    box-shadow 0.25s ease;
}
.legal-contact-links a svg {
  color: var(--goldd);
  flex: none;
}
.legal-contact-links a:hover {
  transform: translateY(-2px);
  border-color: color-mix(in srgb, var(--gold) 60%, var(--line));
  box-shadow: 0 16px 30px -22px var(--sh);
}
[dir='rtl'] .legal-contact-links a svg {
  color: var(--gold2);
}
@media (max-width: 900px) {
  .legal-grid {
    grid-template-columns: 1fr;
  }
  .legal-aside {
    position: static;
  }
  .legal-toc {
    display: none;
  }
}
</style>
