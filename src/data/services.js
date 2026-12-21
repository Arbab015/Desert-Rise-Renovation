/**
 * Service catalogue. Names/descriptions live in the locale files under services.items.<id>.
 * Photos are optional; services without one get a branded gradient tile instead.
 */
import villaPhoto from '@/assets/images/villa-renovation-dubai.webp'
import villaPhoto2 from '@/assets/images/villa-renovation-dubai-2.webp'
import apartmentPhoto from '@/assets/images/apartment-renovation-dubai.webp'
import apartmentPhoto2 from '@/assets/images/apartment-renovation-dubai-2.webp'
import shopsPhoto from '@/assets/images/shop-fitout-dubai.webp'
import shopPhoto2 from '@/assets/images/shop-fitout-dubai-2.webp'
import shopPhoto3 from '@/assets/images/shop-fitout-dubai-3.webp'
import officePhoto from '@/assets/images/office-fitout-dubai.webp'
import officePhoto2 from '@/assets/images/office-fitout-dubai-2.webp'
import bedroomPhoto from '@/assets/images/bedroom-renovation-dubai.webp'
import bedroomPhoto2 from '@/assets/images/bedroom-renovation-dubai-2.webp'
import bedroomPhoto3 from '@/assets/images/bedroom-renovation-dubai-3.webp'
import kitchenPhoto from '@/assets/images/kitchen-renovation-dubai.webp'
import kitchenPhoto2 from '@/assets/images/kitchen-renovation-dubai-2.webp'
import kitchenPhoto3 from '@/assets/images/kitchen-renovation-dubai-3.webp'
import bathroomPhoto from '@/assets/images/bathroom-renovation-dubai.webp'
import bathroomPhoto2 from '@/assets/images/bathroom-renovation-dubai-2.webp'
import bathroomPhoto3 from '@/assets/images/bathroom-renovation-dubai-3.webp'
import livingPhoto from '@/assets/images/living-room-renovation-dubai.webp'
import livingPhoto2 from '@/assets/images/living-room-renovation-dubai-2.webp'
import livingPhoto3 from '@/assets/images/living-room-renovation-dubai-3.webp'
import landscapingPhoto from '@/assets/images/landscaping-dubai-2.webp'
import landscapingPhoto2 from '@/assets/images/landscaping-dubai-3.webp'
import landscapingPhoto3 from '@/assets/images/landscaping-dubai-garden.webp'
import acPhoto from '@/assets/images/ac-repair-dubai.webp'
import acPhoto2 from '@/assets/images/ac-repair-dubai-2.webp'
import acPhoto3 from '@/assets/images/ac-repair-technician-dubai.webp'
import electricalPhoto from '@/assets/images/electrical-services-dubai.webp'
import handymanPhoto from '@/assets/images/handyman-services-dubai.webp'
import plumbingPhoto from '@/assets/images/plumbing-services-dubai.webp'
import paintingPhoto from '@/assets/images/painting-services-dubai.webp'
import carpentryPhoto from '@/assets/images/carpentry-services-dubai.webp'
import poolPhoto from '@/assets/images/pool-services-dubai.webp'

export const services = [
  { id: 'villa', icon: 'home', category: 'renovation', image: villaPhoto, images: [villaPhoto, villaPhoto2] },
  { id: 'apartment', icon: 'building', category: 'renovation', image: apartmentPhoto, images: [apartmentPhoto, apartmentPhoto2] },
  { id: 'shops', icon: 'shop', category: 'renovation', image: shopsPhoto, images: [shopsPhoto, shopPhoto2, shopPhoto3] },
  { id: 'offices', icon: 'building', category: 'renovation', image: officePhoto, images: [officePhoto, officePhoto2] },
  { id: 'bedroom', icon: 'bed', category: 'renovation', image: bedroomPhoto, images: [bedroomPhoto, bedroomPhoto2, bedroomPhoto3] },
  { id: 'kitchen', icon: 'kitchen', category: 'renovation', image: kitchenPhoto, images: [kitchenPhoto, kitchenPhoto2, kitchenPhoto3] },
  { id: 'bathroom', icon: 'bath', category: 'renovation', image: bathroomPhoto, images: [bathroomPhoto, bathroomPhoto2, bathroomPhoto3] },
  { id: 'living', icon: 'sofa', category: 'renovation', image: livingPhoto, images: [livingPhoto, livingPhoto2, livingPhoto3] },
  { id: 'landscaping', icon: 'leaf', category: 'renovation', image: landscapingPhoto, images: [landscapingPhoto, landscapingPhoto2, landscapingPhoto3] },
  { id: 'ac', icon: 'ac', category: 'repairs', image: acPhoto, images: [acPhoto, acPhoto2, acPhoto3] },
  { id: 'electrical', icon: 'bolt', category: 'repairs', image: electricalPhoto, images: [electricalPhoto] },
  { id: 'handyman', icon: 'wrench', category: 'repairs', image: handymanPhoto, images: [handymanPhoto] },
  { id: 'plumbing', icon: 'drop', category: 'repairs', image: plumbingPhoto, images: [plumbingPhoto] },
  { id: 'painting', icon: 'roller', category: 'repairs', image: paintingPhoto, images: [paintingPhoto] },
  { id: 'carpentry', icon: 'hammer', category: 'repairs', image: carpentryPhoto, images: [carpentryPhoto] },
  { id: 'pool', icon: 'pool', category: 'repairs', image: poolPhoto, images: [poolPhoto] },
]

export const categoryMeta = {
  renovation: { icon: 'home' },
  repairs: { icon: 'bolt' },
}

/** Quick links shown in the footer "Popular" column. */
export const popularIds = ['villa', 'ac', 'electrical', 'plumbing', 'painting']
