<script setup>
import PageHero from '@/components/layout/PageHero.vue'

defineProps({
  service: { type: Object, required: true },
})
</script>

<template>
  <PageHero
    variant="service"
    :eyebrow="$t('nav.services')"
    :title="$t(`services.items.${service.id}.name`)"
    :lead="$t(`services.items.${service.id}.detailLead`)"
    :image="service.image || ''"
    :breadcrumb="[
      { label: $t('nav.services'), to: '/#services' },
      { label: $t(`services.items.${service.id}.name`) },
    ]"
  />
</template>
