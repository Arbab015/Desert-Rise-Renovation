<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { useI18n } from 'vue-i18n'
import AppIcon from '@/components/ui/AppIcon.vue'

const { locale } = useI18n()

const copy = computed(() =>
  locale.value === 'ar'
    ? {
        eyebrow: 'الصفحة غير موجودة',
        title: 'لم نعثر على هذه الصفحة',
        message: 'ربما تم نقل الصفحة أو حذفها. يمكنك العودة إلى الرئيسية أو التواصل مع فريقنا في دبي.',
        home: 'العودة إلى الرئيسية',
        contact: 'تواصل معنا',
        services: 'تصفح الخدمات',
      }
    : {
        eyebrow: '404 — Page not found',
        title: 'We could not find that page',
        message:
          'The page may have moved or no longer exists. Return to the home page, browse our services, or contact our Dubai renovation team.',
        home: 'Back to home',
        contact: 'Contact us',
        services: 'Browse services',
      },
)
</script>

<template>
  <section class="section not-found">
    <div class="container-x not-found-inner">
      <span class="eyebrow eyebrow-dark mb-4">{{ copy.eyebrow }}</span>
      <p class="not-found-code" aria-hidden="true">404</p>
      <h1 class="h2">{{ copy.title }}</h1>
      <p class="lead">{{ copy.message }}</p>
      <div class="not-found-actions">
        <RouterLink to="/" class="btn btn-gold">
          {{ copy.home }}
          <AppIcon name="arrow" :size="18" class="flip-rtl" />
        </RouterLink>
        <RouterLink to="/#services" class="btn btn-ghost">{{ copy.services }}</RouterLink>
        <RouterLink to="/contact" class="btn btn-ghost">{{ copy.contact }}</RouterLink>
      </div>
    </div>
  </section>
</template>

<style scoped>
.not-found {
  display: grid;
  min-height: 62vh;
  place-items: center;
  text-align: center;
}
.not-found-inner {
  max-width: 720px;
}
.not-found-code {
  margin: 0;
  font: 700 clamp(90px, 18vw, 180px) / 1 var(--font-display);
  background: linear-gradient(135deg, var(--goldd), var(--gold2));
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}
.not-found .h2 {
  margin-bottom: 14px;
}
.not-found .lead {
  margin-inline: auto;
  margin-bottom: 28px;
}
.not-found-actions {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 12px;
}
</style>
