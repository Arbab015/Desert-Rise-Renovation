/**
 * Service catalogue. Names/descriptions live in the locale files under services.items.<id>.
 * Photos are optional; services without one get a branded gradient tile instead.
 */
import villaPhoto from '@/assets/images/villa.jfif'
import villaPhoto2 from '@/assets/images/villa-2.png'
import apartmentPhoto from '@/assets/images/appartment.jpg'
import apartmentPhoto2 from '@/assets/images/appartment-2.png'
import shopsPhoto from '@/assets/images/shops.jpg'
import shopPhoto2 from '@/assets/images/shop-2.png'
import shopPhoto3 from '@/assets/images/shop-3.png'
import officePhoto from '@/assets/images/office.jpeg'
import officePhoto2 from '@/assets/images/office-2.png'
import bedroomPhoto from '@/assets/images/bedroom.jpg'
import bedroomPhoto2 from '@/assets/images/bedroom-2.png'
import bedroomPhoto3 from '@/assets/images/bedroom-3.png'
import kitchenPhoto from '@/assets/images/kitchen.jpeg'
import kitchenPhoto2 from '@/assets/images/kitchen-2.png'
import kitchenPhoto3 from '@/assets/images/kitchen-3.png'
import bathroomPhoto from '@/assets/images/bathroom.jfif'
import bathroomPhoto2 from '@/assets/images/bathroom-2.png'
import bathroomPhoto3 from '@/assets/images/bathroom-3.png'
import livingPhoto from '@/assets/images/living room.jpg'
import livingPhoto2 from '@/assets/images/living-room-2.png'
import livingPhoto3 from '@/assets/images/living-room-3.png'
import landscapingPhoto from '@/assets/images/landscaping-2.jfif'
import landscapingPhoto2 from '@/assets/images/landscaping-3.jfif'
import landscapingPhoto3 from '@/assets/images/Modern Garden Retreat at Dusk.png'
import acPhoto from '@/assets/images/AC repairing.jfif'
import acPhoto2 from '@/assets/images/AC-repairing.jpg'
import acPhoto3 from '@/assets/images/Technician Repairing Wall-Mounted Air Conditioner.png'
import electricalPhoto from '@/assets/images/electrical.jfif'
import handymanPhoto from '@/assets/images/handyman.jfif'
import plumbingPhoto from '@/assets/images/plumbring.jfif'
import paintingPhoto from '@/assets/images/premium painting.jfif'
import carpentryPhoto from '@/assets/images/carpentry.jpg'
import poolPhoto from '@/assets/images/swimming pool.jfif'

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
