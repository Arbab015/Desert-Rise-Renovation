import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import ServiceDetailView from '../views/ServiceDetailView.vue'
import AboutView from '../views/AboutView.vue'
import TeamView from '../views/TeamView.vue'
import TestimonialsView from '../views/TestimonialsView.vue'
import MissionView from '../views/MissionView.vue'
import ContactView from '../views/ContactView.vue'
import LegalView from '../views/LegalView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/about',
      name: 'about',
      component: AboutView,
    },
    {
      path: '/team',
      name: 'team',
      component: TeamView,
    },
    {
      path: '/services/:id',
      name: 'service-detail',
      component: ServiceDetailView,
    },
    {
      path: '/testimonials',
      name: 'testimonials',
      component: TestimonialsView,
    },
    {
      path: '/mission',
      name: 'mission',
      component: MissionView,
    },
    {
      path: '/contact',
      name: 'contact',
      component: ContactView,
    },
    {
      path: '/terms-and-conditions',
      name: 'terms',
      component: LegalView,
      meta: { legalKey: 'terms' },
    },
    {
      path: '/privacy-policy',
      name: 'privacy',
      component: LegalView,
      meta: { legalKey: 'privacy' },
    },
    {
      path: '/disclaimer',
      name: 'disclaimer',
      component: LegalView,
      meta: { legalKey: 'disclaimer' },
    },
    { path: '/:pathMatch(.*)*', redirect: '/' },
  ],
  scrollBehavior(to, from, saved) {
    if (to.hash) return { el: to.hash, top: 76, behavior: 'smooth' }
    return saved || { top: 0 }
  },
})

export default router
