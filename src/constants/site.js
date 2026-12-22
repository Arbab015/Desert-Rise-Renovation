export const PHONE_MOBILE = '+971543522444'
export const PHONE_MOBILE_LABEL = '+971 54 352 2444'
export const PHONE_OFFICE = '+97143436544'
export const PHONE_OFFICE_LABEL = '+971 4 343 6544'
// wa.me requires digits only (no +, spaces, or dashes)
export const WHATSAPP_NUMBER = '971505438851'
export const EMAIL_INFO = 'info@drrenovation.ae'
export const EMAIL_CONTACT = 'contact@drrenovation.ae'
export const FACEBOOK_URL = 'https://www.facebook.com/profile.php?id=61597740830653'
export const INSTAGRAM_URL = 'https://www.instagram.com/desertriserenovation/'
export const TIKTOK_URL = 'https://www.tiktok.com/@desert.rise.renov'
export const LINKEDIN_URL = 'https://www.linkedin.com/in/arbab-khalid-1a0992200/'

/** Office map: query used by the embed, and the short link used by "Get directions". */
export const OFFICE_MAP_QUERY = 'M&S Business Center Al Garhoud Dubai UAE'
export const OFFICE_MAP_EMBED = `https://www.google.com/maps?q=${encodeURIComponent(OFFICE_MAP_QUERY)}&output=embed`
export const OFFICE_MAP_LINK = 'https://maps.app.goo.gl/Ejzvzn3pbaLtcNKS9?g_st=ic'
/**
 * Hero background slides. Put the files in /public/videos (hero-1.mp4, hero-1.jpg ...).
 * Add or remove entries freely; a missing file is skipped and the animated skyline shows instead.
 */
export const HERO_SLIDES = [1, 2, 3, 4, 5, 6].map((n) => ({
  src: `/videos/hero-${n}.mp4`,
  poster: `/videos/hero-${n}.jpg`,
}))
/** Longest time (seconds) one slide may play before the next one starts. */
export const HERO_SLIDE_MAX = 15
/** Optional hero music (file in /public/audio). Set to '' to remove the sound button. */
export const HERO_AUDIO = '/audio/hero.m4a'
/** Browsers block sound until the visitor clicks or taps once: unmute on that first interaction. */
export const HERO_AUDIO_ON_FIRST_TOUCH = true

export const whatsappLink = (text = '') => {
  const number = String(WHATSAPP_NUMBER).replace(/\D/g, '')
  return `https://wa.me/${number}${text ? `?text=${encodeURIComponent(text)}` : ''}`
}
