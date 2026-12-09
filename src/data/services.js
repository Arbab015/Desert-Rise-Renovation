/**
 * Service catalogue. Names/descriptions live in the locale files under services.items.<id>.
 * Photos are optional; services without one get a branded gradient tile instead.
 */
import villaPhoto from '@/assets/images/villa.jfif'
import apartmentPhoto from '@/assets/images/appartment.jpg'
import shopsPhoto from '@/assets/images/shops.jpg'
import officePhoto from '@/assets/images/office.jpeg'
import bedroomPhoto from '@/assets/images/bedroom.jpg'
import kitchenPhoto from '@/assets/images/kitchen.jpeg'
import bathroomPhoto from '@/assets/images/bathroom.jfif'
import livingPhoto from '@/assets/images/living room.jpg'
import acPhoto from '@/assets/images/AC repairing.jfif'
import electricalPhoto from '@/assets/images/electrical.jfif'
import handymanPhoto from '@/assets/images/handyman.jfif'
import plumbingPhoto from '@/assets/images/plumbring.jfif'
import paintingPhoto from '@/assets/images/premium painting.jfif'
import carpentryPhoto from '@/assets/images/carpentry.jpg'
import poolPhoto from '@/assets/images/swimming pool.jfif'

const triple = (img) => [img, img, img]

export const services = [
  { id: 'villa', icon: 'home', category: 'renovation', image: villaPhoto, images: triple(villaPhoto) },
  { id: 'apartment', icon: 'building', category: 'renovation', image: apartmentPhoto, images: triple(apartmentPhoto) },
  { id: 'shops', icon: 'shop', category: 'renovation', image: shopsPhoto, images: triple(shopsPhoto) },
  { id: 'offices', icon: 'building', category: 'renovation', image: officePhoto, images: triple(officePhoto) },
  { id: 'bedroom', icon: 'bed', category: 'renovation', image: bedroomPhoto, images: triple(bedroomPhoto) },
  { id: 'kitchen', icon: 'kitchen', category: 'renovation', image: kitchenPhoto, images: triple(kitchenPhoto) },
  { id: 'bathroom', icon: 'bath', category: 'renovation', image: bathroomPhoto, images: triple(bathroomPhoto) },
  { id: 'living', icon: 'sofa', category: 'renovation', image: livingPhoto, images: triple(livingPhoto) },
  { id: 'landscaping', icon: 'leaf', category: 'renovation' },
  { id: 'ac', icon: 'ac', category: 'repairs', image: acPhoto, images: triple(acPhoto) },
  { id: 'electrical', icon: 'bolt', category: 'repairs', image: electricalPhoto, images: triple(electricalPhoto) },
  { id: 'handyman', icon: 'wrench', category: 'repairs', image: handymanPhoto, images: triple(handymanPhoto) },
  { id: 'plumbing', icon: 'drop', category: 'repairs', image: plumbingPhoto, images: triple(plumbingPhoto) },
  { id: 'painting', icon: 'roller', category: 'repairs', image: paintingPhoto, images: triple(paintingPhoto) },
  { id: 'carpentry', icon: 'hammer', category: 'repairs', image: carpentryPhoto, images: triple(carpentryPhoto) },
  { id: 'pool', icon: 'pool', category: 'repairs', image: poolPhoto, images: triple(poolPhoto) },
]

export const categoryMeta = {
  renovation: { icon: 'home' },
  repairs: { icon: 'bolt' },
}

/** Quick links shown in the footer "Popular" column. */
export const popularIds = ['villa', 'ac', 'electrical', 'plumbing', 'painting']
