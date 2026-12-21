import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { services } from '@/data/services'
import { serviceExtras, sharedContent } from '@/data/serviceContent'
import { useServicesState } from '@/composables/useServicesState'

export function useServiceDetail(route) {
  const { locale, t } = useI18n()
  const { selectedService } = useServicesState()

  const activeService = computed(() =>
    services.find((serviceItem) => serviceItem.id === route.params.id),
  )
  const otherServices = computed(() =>
    services.filter((serviceItem) => serviceItem.id !== route.params.id),
  )
  const serviceImages = computed(() => {
    if (!activeService.value) return []
    if (Array.isArray(activeService.value.images) && activeService.value.images.length)
      return activeService.value.images
    return activeService.value.image ? [activeService.value.image] : []
  })
  const serviceName = computed(() =>
    activeService.value ? t(`services.items.${activeService.value.id}.name`) : '',
  )
  const servicePageContent = computed(() => sharedContent[locale.value === 'ar' ? 'ar' : 'en'])
  const serviceExtrasContent = computed(() => {
    const base = activeService.value ? serviceExtras[activeService.value.id] : null
    const lang = locale.value === 'ar' ? 'ar' : 'en'
    return base?.[lang] || { solutions: [], benefits: [] }
  })
  const whySectionImage = computed(() => {
    const serviceImageList = serviceImages.value
    return serviceImageList[1] || serviceImageList[0] || activeService.value?.image || ''
  })
  const serviceProcessSteps = computed(() => {
    const icons = ['chat', 'receipt', 'wrench', 'sparkle']
    return [1, 2, 3, 4].map((stepNumber, index) => ({
      n: stepNumber,
      icon: icons[index],
      title: t(`process.steps.s${stepNumber}.title`),
      desc: t(`process.steps.s${stepNumber}.desc`),
    }))
  })
  function replaceServicePlaceholder(str) {
    return (str || '').replaceAll('{service}', serviceName.value)
  }

  const activeImageIndex = ref(0)
  const isLightboxOpen = ref(false)
  const touchStartClientX = ref(0)

  const sliderTrackStyle = computed(() => ({
    transform: `translateX(${locale.value === 'ar' ? activeImageIndex.value * 100 : -activeImageIndex.value * 100}%)`,
  }))

  watch(
    () => route.params.id,
    () => {
      activeImageIndex.value = 0
      isLightboxOpen.value = false
    },
  )

  function showNextImage() {
    if (serviceImages.value.length < 2) return
    activeImageIndex.value = (activeImageIndex.value + 1) % serviceImages.value.length
  }
  function showPreviousImage() {
    if (serviceImages.value.length < 2) return
    activeImageIndex.value =
      (activeImageIndex.value - 1 + serviceImages.value.length) % serviceImages.value.length
  }
  function goToImage(index) {
    activeImageIndex.value = index
  }
  function openLightbox(index = activeImageIndex.value) {
    activeImageIndex.value = index
    isLightboxOpen.value = true
  }
  function closeLightbox() {
    isLightboxOpen.value = false
  }
  function onKey(event) {
    if (!isLightboxOpen.value) return
    if (event.key === 'Escape') closeLightbox()
    if (event.key === 'ArrowRight') showNextImage()
    if (event.key === 'ArrowLeft') showPreviousImage()
  }
  function onTouchStart(event) {
    touchStartClientX.value = event.changedTouches[0].clientX
  }
  function onTouchEnd(event) {
    const deltaX = event.changedTouches[0].clientX - touchStartClientX.value
    if (Math.abs(deltaX) < 40) return
    if (deltaX < 0) showNextImage()
    else showPreviousImage()
  }
  function selectServiceForQuote(serviceItem) {
    selectedService.value = serviceItem?.id || activeService.value?.id || ''
  }

  watch(isLightboxOpen, (isOpen) => {
    document.body.style.overflow = isOpen ? 'hidden' : ''
  })

  onMounted(() => window.addEventListener('keydown', onKey))
  onBeforeUnmount(() => {
    document.body.style.overflow = ''
    window.removeEventListener('keydown', onKey)
  })

  return {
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
  }
}
