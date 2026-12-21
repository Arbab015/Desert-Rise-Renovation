import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import { services } from '@/data/services'
import { i18n } from '@/i18n'

const AboutView = () => import('@/views/AboutView.vue')
const TeamView = () => import('@/views/TeamView.vue')
const ServiceDetailView = () => import('@/views/ServiceDetailView.vue')
const TestimonialsView = () => import('@/views/TestimonialsView.vue')
const ContactView = () => import('@/views/ContactView.vue')
const LegalView = () => import('@/views/LegalView.vue')
const NotFoundView = () => import('@/views/NotFoundView.vue')

const SITE_URL = 'https://drrenovation.ae'
const SITE_NAME = 'Desert Rise Renovation'
const OG_IMAGE = `${SITE_URL}/og-image.webp`
const DEFAULT_TITLE = 'Desert Rise Renovation | Dubai Renovation & Technical Services'
const DEFAULT_DESCRIPTION =
  'Desert Rise Renovation Technical Services L.L.C provides villa renovation, apartment renovation, office fit-outs, shop fit-outs, AC, electrical, plumbing and painting services in Dubai.'
const SERVICE_FALLBACK_TITLE = `Renovation Services Dubai | ${SITE_NAME}`
const SERVICE_FALLBACK_DESCRIPTION =
  'Explore renovation, fit-out and maintenance services in Dubai from Desert Rise Renovation Technical Services L.L.C.'

function serviceMeta(to) {
  const serviceId = String(to.params.id || '')
  const service = services.find((item) => item.id === serviceId)
  const isArabic = i18n.global.locale.value === 'ar'

  if (!service) {
    return { title: SERVICE_FALLBACK_TITLE, description: SERVICE_FALLBACK_DESCRIPTION }
  }

  const name = i18n.global.t(`services.items.${serviceId}.name`)
  const lead = i18n.global.t(`services.items.${serviceId}.detailLead`)

  if (isArabic) {
    return {
      title: `${name} في دبي | ${SITE_NAME}`,
      description: `${lead} خدمات تجديد وصيانة احترافية في دبي من ${SITE_NAME}.`,
    }
  }

  return {
    title: `${name} Services Dubai | ${SITE_NAME}`,
    description: `${lead} Professional renovation and maintenance services in Dubai by ${SITE_NAME} Technical Services L.L.C.`,
  }
}

function setMetaTag(nameOrProperty, value, attribute = 'name') {
  if (typeof document === 'undefined') return
  let tag = document.head.querySelector(`meta[${attribute}="${nameOrProperty}"]`)
  if (!tag) {
    tag = document.createElement('meta')
    tag.setAttribute(attribute, nameOrProperty)
    document.head.appendChild(tag)
  }
  tag.setAttribute('content', value)
}

function setCanonical(url) {
  if (typeof document === 'undefined') return
  let link = document.head.querySelector('link[rel="canonical"]')
  if (!link) {
    link = document.createElement('link')
    link.rel = 'canonical'
    document.head.appendChild(link)
  }
  link.href = url
}

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
      meta: {
        title: DEFAULT_TITLE,
        description: DEFAULT_DESCRIPTION,
      },
    },
    {
      path: '/about',
      name: 'about',
      component: AboutView,
      meta: {
        title: `About ${SITE_NAME} | Dubai Renovation Company`,
        description:
          'Learn about Desert Rise Renovation Technical Services L.L.C, a Dubai renovation and maintenance company for villas, apartments, offices and shops.',
      },
    },
    {
      path: '/team',
      name: 'team',
      component: TeamView,
      meta: {
        title: `Our Renovation Team | ${SITE_NAME} Dubai`,
        description:
          'Meet the Desert Rise Renovation team delivering professional renovation, maintenance and fit-out services across Dubai.',
      },
    },
    {
      path: '/services/:id',
      name: 'service-detail',
      component: ServiceDetailView,
      meta: {
        title: serviceMeta,
        description: serviceMeta,
      },
    },
    {
      path: '/testimonials',
      name: 'testimonials',
      component: TestimonialsView,
      meta: {
        title: `Client Reviews | ${SITE_NAME} Dubai`,
        description:
          'Read client reviews and testimonials for Desert Rise Renovation Technical Services L.L.C in Dubai.',
      },
    },
    {
      path: '/contact',
      name: 'contact',
      component: ContactView,
      meta: {
        title: `Contact ${SITE_NAME} | Renovation Services Dubai`,
        description:
          'Contact Desert Rise Renovation Technical Services L.L.C for villa renovation, apartment renovation, office fit-out, AC, plumbing, electrical and painting services in Dubai.',
      },
    },
    {
      path: '/terms-and-conditions',
      name: 'terms',
      component: LegalView,
      meta: {
        legalKey: 'terms',
        title: `Terms and Conditions | ${SITE_NAME} Dubai`,
        description:
          'Read the terms and conditions for Desert Rise Renovation Technical Services L.L.C renovation and maintenance services in Dubai.',
      },
    },
    {
      path: '/privacy-policy',
      name: 'privacy',
      component: LegalView,
      meta: {
        legalKey: 'privacy',
        title: `Privacy Policy | ${SITE_NAME} Dubai`,
        description:
          'Learn how Desert Rise Renovation Technical Services L.L.C handles personal information submitted through our Dubai renovation website.',
      },
    },
    {
      path: '/disclaimer',
      name: 'disclaimer',
      component: LegalView,
      meta: {
        legalKey: 'disclaimer',
        title: `Disclaimer | ${SITE_NAME} Dubai`,
        description:
          'Read the disclaimer for information published by Desert Rise Renovation Technical Services L.L.C about renovation services in Dubai.',
      },
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: NotFoundView,
      meta: {
        title: `Page Not Found | ${SITE_NAME}`,
        description:
          'The page you are looking for could not be found. Return to Desert Rise Renovation home page or contact our Dubai renovation team.',
      },
    },
  ],
  scrollBehavior(to, from, saved) {
    if (to.hash) return { el: to.hash, top: 76, behavior: 'smooth' }
    return saved || { top: 0 }
  },
})

export function applySeoMeta(to) {
  if (typeof document === 'undefined') return

  const resolveMeta = (value) => (typeof value === 'function' ? value(to) : value)
  const title = resolveMeta(to.meta.title)?.title || resolveMeta(to.meta.title) || DEFAULT_TITLE
  const description =
    resolveMeta(to.meta.description)?.description ||
    resolveMeta(to.meta.description) ||
    DEFAULT_DESCRIPTION
  const canonicalUrl = new URL(to.path, SITE_URL).toString()

  document.title = title
  setCanonical(canonicalUrl)
  setMetaTag('description', description)
  setMetaTag('og:title', title, 'property')
  setMetaTag('og:description', description, 'property')
  setMetaTag('og:url', canonicalUrl, 'property')
  setMetaTag('og:image', OG_IMAGE, 'property')
  setMetaTag('twitter:title', title)
  setMetaTag('twitter:description', description)
  setMetaTag('twitter:image', OG_IMAGE)
}

router.afterEach(applySeoMeta)

export default router
