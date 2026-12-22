<script setup>
import { reactive, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import AppIcon from '@/components/ui/AppIcon.vue'
import PageHero from '@/components/layout/PageHero.vue'
import { services } from '@/data/services'
import {
  EMAIL_CONTACT,
  EMAIL_INFO,
  FACEBOOK_URL,
  INSTAGRAM_URL,
  OFFICE_MAP_EMBED,
  OFFICE_MAP_LINK,
  PHONE_MOBILE,
  PHONE_MOBILE_LABEL,
  PHONE_OFFICE,
  PHONE_OFFICE_LABEL,
  TIKTOK_URL,
  whatsappLink,
} from '@/constants/site'
import { sendMail } from '@/utils/sendMail'
import teamWork from '@/assets/images/desert-rise-renovation-team-at-work.webp'

const { t } = useI18n()

const mapEmbed = OFFICE_MAP_EMBED
const mapLink = OFFICE_MAP_LINK

const contactChannels = [
  {
    key: 'whatsapp',
    icon: 'whatsapp',
    href: whatsappLink(),
    external: true,
    value: PHONE_MOBILE_LABEL,
    tone: 'wa',
  },
  {
    key: 'mobile',
    icon: 'phone',
    href: `tel:${PHONE_MOBILE}`,
    value: PHONE_MOBILE_LABEL,
    tone: 'teal',
  },
  {
    key: 'office',
    icon: 'phone',
    href: `tel:${PHONE_OFFICE}`,
    value: PHONE_OFFICE_LABEL,
    tone: 'blue',
  },
  {
    key: 'email',
    icon: 'mail',
    href: `mailto:${EMAIL_CONTACT}`,
    value: EMAIL_CONTACT,
    tone: 'amber',
  },
  {
    key: 'emailInfo',
    icon: 'mail',
    href: `mailto:${EMAIL_INFO}`,
    value: EMAIL_INFO,
    tone: 'gold',
  },
  {
    key: 'visit',
    icon: 'mapPin',
    href: mapLink,
    external: true,
    i18n: 'contact.locationValue',
    tone: 'gold',
  },
  {
    key: 'hours',
    icon: 'clock',
    i18n: 'footer.hours',
    tone: 'night',
  },
]

const socialLinks = [
  { key: 'facebook', icon: 'facebook', href: FACEBOOK_URL, tone: 'facebook' },
  { key: 'instagram', icon: 'instagram', href: INSTAGRAM_URL, tone: 'instagram' },
  { key: 'tiktok', icon: 'tiktok', href: TIKTOK_URL, tone: 'tiktok' },
]

const faqKeys = ['q1', 'q2', 'q3', 'q4']

const contactForm = reactive({
  name: '',
  phone: '',
  email: '',
  service: '',
  area: '',
  message: '',
  website: '',
})
const formErrors = reactive({ name: '', phone: '', email: '', message: '' })
const isSent = ref(false)
const isSending = ref(false)
const formSubmitError = ref('')

watch(contactForm, () => {
  Object.keys(formErrors).forEach((key) => {
    formErrors[key] = ''
  })
  isSent.value = false
  formSubmitError.value = ''
})

function validateContactForm() {
  formErrors.name = contactForm.name.length >= 2 ? '' : t('contact.errors.name')
  formErrors.phone =
    contactForm.phone.replace(/\D/g, '').length >= 7 ? '' : t('contact.errors.phone')
  formErrors.email =
    contactForm.email === '' || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactForm.email)
      ? ''
      : t('contact.errors.email')
  formErrors.message = contactForm.message.length >= 10 ? '' : t('contact.errors.message')
  return !Object.values(formErrors).some(Boolean)
}

async function submitContactForm() {
  if (contactForm.website || !validateContactForm() || isSending.value) return
  const serviceName = contactForm.service
    ? t(`services.items.${contactForm.service}.name`)
    : t('contact.other')
  const subject = t('pages.contactPage.emailSubject', {
    name: contactForm.name,
    service: serviceName,
  })
  const body = t('pages.contactPage.emailBody', {
    name: contactForm.name,
    phone: contactForm.phone,
    email: contactForm.email || '—',
    service: serviceName,
    area: contactForm.area || '—',
    message: contactForm.message,
  })
  isSending.value = true
  formSubmitError.value = ''
  isSent.value = false
  try {
    await sendMail({
      type: 'contact',
      name: contactForm.name,
      phone: contactForm.phone,
      email: contactForm.email,
      service: serviceName,
      area: contactForm.area,
      subject,
      body,
      website: contactForm.website,
    })
    isSent.value = true
  } catch {
    formSubmitError.value = t('common.sendError')
  } finally {
    isSending.value = false
  }
}
</script>

<template>
  <div>
    <PageHero
      variant="service"
      :eyebrow="$t('pages.contactPage.eyebrow')"
      :title="$t('pages.contactPage.title')"
      :lead="$t('pages.contactPage.lead')"
      :image="teamWork"
      :image-alt="$t('pages.contactPage.title')"
      :breadcrumb="[{ label: $t('nav.contact') }]"
    />

    <section class="section contact-contactChannels">
      <div class="container-x">
        <div v-reveal class="contactChannels-head">
          <span class="eyebrow eyebrow-dark mb-4">{{
            $t('pages.contactPage.channelsEyebrow')
          }}</span>
          <h2 class="h2">{{ $t('pages.contactPage.channelsTitle') }}</h2>
        </div>

        <div class="contactChannels-grid">
          <component
            :is="c.href ? 'a' : 'div'"
            v-for="(c, i) in contactChannels"
            :key="c.key"
            v-reveal="i * 60"
            :href="c.href || undefined"
            :target="c.external ? '_blank' : undefined"
            :rel="c.external ? 'noopener' : undefined"
            class="channel"
            :class="[`tone-${c.tone}`, { 'is-link': c.href }]"
          >
            <span class="channel-icon"><AppIcon :name="c.icon" :size="22" /></span>
            <span class="channel-body">
              <span class="channel-label">{{
                $t(`pages.contactPage.channels.${c.key}.title`)
              }}</span>
              <span class="channel-value">{{ c.i18n ? $t(c.i18n) : c.value }}</span>
              <span class="channel-desc">{{ $t(`pages.contactPage.channels.${c.key}.desc`) }}</span>
            </span>
            <span v-if="c.href" class="channel-action">
              {{ $t(`pages.contactPage.channels.${c.key}.action`) }}
              <AppIcon name="arrowUpRight" :size="15" />
            </span>
          </component>
        </div>

        <div v-reveal class="social-row">
          <div class="social-row-inner">
            <span class="social-label">{{ $t('pages.contactPage.socialTitle') }}</span>
            <div class="social-links">
              <a
                v-for="s in socialLinks"
                :key="s.key"
                :href="s.href"
                target="_blank"
                rel="noopener"
                class="social-link"
                :class="s.tone"
                :aria-label="$t(`a11y.${s.key}`)"
              >
                <AppIcon :name="s.icon" :size="18" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section contact-main">
      <div class="container-x contact-main-grid">
        <form v-reveal class="contact-form" novalidate @submit.prevent="submitContactForm">
          <div class="form-head">
            <span class="eyebrow eyebrow-dark mb-3">{{ $t('pages.contactPage.formEyebrow') }}</span>
            <h2 class="h2">{{ $t('pages.contactPage.formTitle') }}</h2>
            <p class="form-note">{{ $t('pages.contactPage.formNote') }}</p>
          </div>

          <div class="form-grid">
            <label class="field">
              <span>{{ $t('contact.name') }} <span class="req">*</span></span>
              <input
                v-model.trim="contactForm.name"
                class="input"
                :class="{ 'is-invalid': formErrors.name }"
                required
                autocomplete="name"
                :placeholder="$t('contact.name')"
              />
              <span v-if="formErrors.name" class="field-error" role="alert">{{ formErrors.name }}</span>
            </label>
            <label class="field">
              <span>{{ $t('contact.phone') }} <span class="req">*</span></span>
              <input
                v-model.trim="contactForm.phone"
                class="input"
                :class="{ 'is-invalid': formErrors.phone }"
                required
                type="tel"
                inputmode="tel"
                autocomplete="tel"
                :placeholder="$t('contact.phone')"
              />
              <span v-if="formErrors.phone" class="field-error" role="alert">{{ formErrors.phone }}</span>
            </label>
            <label class="field">
              <span>{{ $t('pages.contactPage.email') }}</span>
              <input
                v-model.trim="contactForm.email"
                class="input"
                :class="{ 'is-invalid': formErrors.email }"
                type="email"
                autocomplete="email"
                :placeholder="EMAIL_CONTACT"
              />
              <span v-if="formErrors.email" class="field-error" role="alert">{{ formErrors.email }}</span>
            </label>
            <label class="field">
              <span>{{ $t('pages.contactPage.area') }}</span>
              <input
                v-model.trim="contactForm.area"
                class="input"
                :placeholder="$t('pages.contactPage.areaPlaceholder')"
              />
            </label>
          </div>

          <label class="field">
            <span>{{ $t('contact.service') }}</span>
            <select v-model="contactForm.service" class="input">
              <option value="">{{ $t('contact.service') }}</option>
              <option v-for="s in services" :key="s.id" :value="s.id">
                {{ $t(`services.items.${s.id}.name`) }}
              </option>
              <option value="other">{{ $t('contact.other') }}</option>
            </select>
          </label>

          <label class="field">
            <span>{{ $t('contact.message') }} <span class="req">*</span></span>
            <textarea
              v-model.trim="contactForm.message"
              class="input input-area"
              :class="{ 'is-invalid': formErrors.message }"
              rows="5"
              :placeholder="$t('pages.contactPage.messagePlaceholder')"
            />
            <span v-if="formErrors.message" class="field-error" role="alert">{{ formErrors.message }}</span>
          </label>

          <div class="honeypot" aria-hidden="true">
            <label for="contact-website">Website</label>
            <input
              id="contact-website"
              v-model.trim="contactForm.website"
              type="text"
              name="website"
              tabindex="-1"
              autocomplete="off"
            />
          </div>

          <p v-if="formSubmitError" class="form-error" role="alert">{{ formSubmitError }}</p>
          <p v-if="isSent" class="form-confirm" role="status">
            <AppIcon name="check" :size="18" />
            <span>{{ $t('contact.confirmation') }}</span>
          </p>

          <button class="btn btn-gold send-btn" type="submit" :disabled="isSending">
            <AppIcon name="mail" :size="18" />
            <span>{{ isSending ? $t('common.sending') : $t('contact.send') }}</span>
          </button>
        </form>

        <aside v-reveal="90" class="contact-side">
          <div class="office-card">
            <span class="office-eyebrow">{{ $t('pages.contactPage.officeTitle') }}</span>
            <h3>{{ $t('pages.contactPage.officeDesc') }}</h3>
            <ul class="office-list">
              <li>
                <AppIcon name="mapPin" :size="18" />
                <span>{{ $t('contact.locationValue') }}</span>
              </li>
              <li>
                <AppIcon name="phone" :size="18" />
                <a :href="`tel:${PHONE_MOBILE}`" dir="ltr">{{ PHONE_MOBILE_LABEL }}</a>
              </li>
              <li>
                <AppIcon name="mail" :size="18" />
                <a :href="`mailto:${EMAIL_CONTACT}`">{{ EMAIL_CONTACT }}</a>
              </li>
              <li>
                <AppIcon name="mail" :size="18" />
                <a :href="`mailto:${EMAIL_INFO}`">{{ EMAIL_INFO }}</a>
              </li>
              <li>
                <AppIcon name="clock" :size="18" />
                <span>{{ $t('footer.hours') }}</span>
              </li>
            </ul>
            <a class="btn btn-gold office-cta" :href="mapLink" target="_blank" rel="noopener">
              {{ $t('contact.directions') }}
              <AppIcon name="arrowUpRight" :size="16" />
            </a>
          </div>

          <div class="response-card">
            <span class="resp-ico"><AppIcon name="clock" :size="20" /></span>
            <div>
              <h3>{{ $t('pages.contactPage.responseTitle') }}</h3>
              <p>{{ $t('pages.contactPage.responseText') }}</p>
            </div>
          </div>

          <div class="map-card">
            <div class="map-label">
              <AppIcon name="mapPin" :size="14" />
              <span>{{ $t('contact.address') }}</span>
            </div>
            <iframe
              class="map-frame"
              :src="mapEmbed"
              :title="$t('contact.mapTitle')"
              loading="lazy"
              referrerpolicy="no-referrer-when-downgrade"
              allowfullscreen
            ></iframe>
          </div>

        </aside>
      </div>
    </section>

    <section class="section contact-faq">
      <div class="container-x faq-grid">
        <div v-reveal class="faq-copy">
          <span class="eyebrow eyebrow-dark mb-4">{{ $t('pages.contactPage.faqEyebrow') }}</span>
          <h2 class="h2">{{ $t('pages.contactPage.faqTitle') }}</h2>
        </div>

        <div class="faq-list">
          <details v-for="(key, i) in faqKeys" :key="key" v-reveal="i * 60" class="faq-item">
            <summary>
              <span>{{ $t(`pages.contactPage.faq.${key}.q`) }}</span>
              <AppIcon name="plus" :size="18" />
            </summary>
            <p>{{ $t(`pages.contactPage.faq.${key}.a`) }}</p>
          </details>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.contactChannels-head {
  max-width: 640px;
  margin-bottom: 34px;
}
.contactChannels-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 18px;
}
.channel {
  --accent: var(--gold);
  --deep: var(--goldd);
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 16px;
  overflow: hidden;
  padding: 24px 24px 22px;
  border: 1px solid var(--line);
  border-radius: 20px;
  background:
    linear-gradient(140deg, color-mix(in srgb, var(--accent) 9%, transparent), transparent 55%),
    var(--sf);
  color: inherit;
  text-decoration: none;
  box-shadow: 0 18px 40px -34px var(--sh);
  transition:
    transform 0.3s ease,
    border-color 0.3s ease,
    box-shadow 0.3s ease;
}
.channel::before {
  content: '';
  position: absolute;
  inset-inline: 0;
  top: 0;
  height: 3px;
  background: linear-gradient(90deg, transparent, var(--accent), transparent);
  opacity: 0.7;
}
.channel.is-link:hover {
  transform: translateY(-5px);
  border-color: color-mix(in srgb, var(--accent) 55%, var(--line));
  box-shadow: 0 28px 52px -32px color-mix(in srgb, var(--deep) 45%, var(--sh));
}
.channel-icon {
  display: grid;
  place-items: center;
  width: 50px;
  height: 50px;
  border-radius: 14px;
  color: #fff;
  background: linear-gradient(140deg, var(--accent), var(--deep));
  box-shadow: 0 12px 24px -12px var(--deep);
  transition: transform 0.3s ease;
}
.channel.is-link:hover .channel-icon {
  transform: translateY(-2px) scale(1.05);
}
.channel-body {
  display: flex;
  flex-direction: column;
  gap: 3px;
  min-width: 0;
}
.channel-label {
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--mut);
}
.channel-value {
  font-size: 15px;
  font-weight: 700;
  line-height: 1.45;
  color: var(--ink);
  overflow-wrap: anywhere;
}
.channel-desc {
  margin-top: 4px;
  font-size: 13.5px;
  line-height: 1.6;
  color: var(--mut);
}
.channel-action {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin-top: auto;
  padding-top: 4px;
  font-size: 13px;
  font-weight: 700;
  color: var(--deep);
  transition:
    gap 0.25s ease,
    color 0.25s ease;
}
.channel.is-link:hover .channel-action {
  gap: 10px;
  color: var(--ink);
}
:global([data-theme='dark'] .channel-action) {
  color: var(--gold2);
}

.tone-wa {
  --accent: #25d366;
  --deep: #128c4b;
}
.tone-teal {
  --accent: #2fb5c9;
  --deep: #0a5088;
}
.tone-blue {
  --accent: #4f7cf0;
  --deep: #2447a8;
}
.tone-amber {
  --accent: #e8a33d;
  --deep: #a35a17;
}
.tone-gold {
  --accent: var(--gold);
  --deep: var(--goldd);
}
.tone-night {
  --accent: var(--blk2);
  --deep: var(--blk);
}

.social-row {
  margin-top: 30px;
  padding-top: 24px;
  border-top: 1px solid var(--line);
}
.social-row-inner {
  display: flex;
  align-items: center;
  justify-content: flex-start;
  gap: 18px;
  flex-wrap: wrap;
}
.social-label {
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--mut);
  min-width: 88px;
}
.social-links {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}
.social-link {
  display: grid;
  place-items: center;
  width: 42px;
  height: 42px;
  border-radius: 12px;
  color: #fff;
  transition:
    transform 0.25s ease,
    box-shadow 0.25s ease,
    filter 0.25s ease;
}
.social-link:hover {
  transform: translateY(-3px);
  filter: brightness(1.08);
  box-shadow: 0 12px 22px -12px rgb(0 0 0 / 0.45);
}
.facebook {
  background: #1877f2;
}
.instagram {
  background: linear-gradient(135deg, #f58529, #dd2a7b 55%, #515bd4);
}
.tiktok {
  background: #111827;
  box-shadow: inset 0 0 0 1px rgb(255 255 255 / 0.12);
}

.contact-main {
  background:
    radial-gradient(
      ellipse 42% 40% at 0% 0%,
      color-mix(in srgb, var(--gold) 9%, transparent),
      transparent 70%
    ),
    linear-gradient(180deg, var(--bg) 0%, color-mix(in srgb, var(--alt) 35%, var(--bg)) 100%);
}
.contact-main-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.85fr);
  align-items: start;
  gap: 26px;
}
.contact-form {
  padding: clamp(24px, 3.4vw, 38px);
  border: 1px solid var(--line);
  border-radius: 24px;
  background: var(--sf);
  box-shadow: 0 30px 60px -46px var(--sh);
}
.form-head {
  margin-bottom: 24px;
}
.form-head .h2 {
  margin-bottom: 10px;
}
.form-note {
  margin: 0;
  color: var(--mut);
  font-size: 14.5px;
  line-height: 1.7;
}
.form-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
  margin-bottom: 16px;
}
.field {
  display: flex;
  flex-direction: column;
  gap: 7px;
  margin-bottom: 16px;
}
.form-grid .field {
  margin-bottom: 0;
}
.field > span {
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--mut);
}
.input {
  width: 100%;
  padding: 13px 15px;
  border: 1px solid var(--line);
  border-radius: 12px;
  outline: none;
  font: inherit;
  font-size: 14px;
  color: var(--ink);
  background: var(--alt);
  transition:
    border-color 0.2s ease,
    box-shadow 0.2s ease;
}
.input:focus {
  border-color: var(--gold);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--gold) 20%, transparent);
}
.input-area {
  min-height: 128px;
  resize: vertical;
}
.input.is-invalid {
  border-color: #d64545;
}
.field-error {
  display: block;
  font-size: 12.5px;
  line-height: 1.5;
  color: #c53030;
}
.honeypot {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
}
.req { color: #d64545; margin-inline-start: 2px; }
.form-confirm {
  display: flex;
  align-items: flex-start;
  gap: 9px;
  margin: 0;
  padding: 13px 15px;
  border: 1px solid color-mix(in srgb, #25a35a 40%, var(--line));
  border-radius: 12px;
  background: color-mix(in srgb, #25a35a 9%, var(--sf));
  color: var(--ink);
  font-size: 13.5px;
  line-height: 1.6;
}
.form-confirm svg {
  flex: none;
  margin-top: 2px;
  color: #1f8f4d;
}
.form-error {
  margin: 0;
  font-size: 13px;
  line-height: 1.5;
  color: #c53030;
}
select.input {
  cursor: pointer;
  appearance: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%238a93a6' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 15px center;
  padding-inline-end: 42px;
}
[dir='rtl'] select.input {
  background-position: left 15px center;
}
.send-btn {
  width: fit-content;
  margin-top: 4px;
}
.send-btn:disabled {
  opacity: 0.65;
  cursor: wait;
}

.contact-side {
  display: grid;
  gap: 16px;
}
.office-card {
  position: relative;
  overflow: hidden;
  padding: 26px;
  border: 1px solid color-mix(in srgb, var(--gold) 34%, transparent);
  border-radius: 22px;
  background:
    radial-gradient(ellipse 70% 100% at 100% 0%, rgb(217 176 74 / 0.2), transparent 60%),
    linear-gradient(160deg, #0a1428, var(--blk));
  color: #f3eedd;
}
.office-eyebrow {
  display: inline-block;
  margin-bottom: 8px;
  font-size: 11.5px;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--gold2);
}
.office-card h3 {
  margin: 0;
  font-size: 1.12rem;
  line-height: 1.5;
  color: #fff;
}
.office-list {
  display: grid;
  gap: 12px;
  margin: 18px 0;
}
.office-list li {
  display: flex;
  gap: 11px;
  color: #c8bfa6;
  font-size: 13.8px;
  line-height: 1.55;
}
.office-list svg {
  flex: none;
  margin-top: 2px;
  color: var(--gold2);
}
.office-list a {
  color: #f3eedd;
  text-decoration: none;
  transition: color 0.2s ease;
}
.office-list a:hover {
  color: var(--gold2);
}
.office-cta {
  margin-top: 4px;
}

.response-card {
  display: flex;
  align-items: flex-start;
  gap: 13px;
  padding: 18px 20px;
  border: 1px solid var(--line);
  border-radius: 18px;
  background: color-mix(in srgb, var(--gold) 6%, var(--sf));
}
.resp-ico {
  display: grid;
  flex: none;
  place-items: center;
  width: 44px;
  height: 44px;
  border-radius: 12px;
  color: #14110a;
  background: linear-gradient(145deg, var(--gold2), var(--gold));
}
.response-card h3 {
  margin: 0 0 4px;
  font-size: 1rem;
  color: var(--ink);
}
.response-card p {
  margin: 0;
  color: var(--mut);
  font-size: 13.5px;
  line-height: 1.6;
}

.map-card {
  overflow: hidden;
  border: 1px solid var(--line);
  border-radius: 20px;
  background: var(--alt);
}
.map-label {
  display: flex;
  align-items: center;
  gap: 7px;
  padding: 11px 16px;
  font-size: 12.5px;
  font-weight: 700;
  color: var(--mut);
  background: var(--sf);
  border-bottom: 1px solid var(--line);
}
.map-label svg {
  color: var(--goldd);
}
:global([data-theme='dark'] .map-label svg) {
  color: var(--gold2);
}
.map-frame {
  display: block;
  width: 100%;
  height: 230px;
  border: 0;
}

.social-block {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 14px 18px;
  border: 1px solid var(--line);
  border-radius: 16px;
  background: var(--sf);
}
.social-block > span {
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--mut);
}

.contact-faq {
  background: color-mix(in srgb, var(--alt) 40%, var(--bg));
}
.faq-grid {
  display: grid;
  grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.2fr);
  align-items: start;
  gap: clamp(26px, 4vw, 56px);
}
.faq-copy {
  position: sticky;
  top: 96px;
}
.faq-list {
  display: grid;
  gap: 12px;
}
.faq-item {
  overflow: hidden;
  border: 1px solid var(--line);
  border-radius: 16px;
  background: var(--sf);
  transition: border-color 0.25s ease;
}
.faq-item[open] {
  border-color: color-mix(in srgb, var(--gold) 42%, var(--line));
}
.faq-item summary {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 18px 20px;
  cursor: pointer;
  font-size: 14.5px;
  font-weight: 600;
  color: var(--ink);
  list-style: none;
}
.faq-item summary::-webkit-details-marker {
  display: none;
}
.faq-item summary svg {
  flex: none;
  color: var(--goldd);
  transition: transform 0.3s ease;
}
:global([data-theme='dark'] .faq-item summary svg) {
  color: var(--gold2);
}
.faq-item[open] summary svg {
  transform: rotate(45deg);
}
.faq-item p {
  margin: 0;
  padding: 0 20px 18px;
  color: var(--mut);
  font-size: 14px;
  line-height: 1.72;
}

@media (max-width: 1023px) {
  .contact-main-grid,
  .faq-grid {
    grid-template-columns: 1fr;
  }
  .faq-copy {
    position: static;
  }
}
@media (max-width: 960px) {
  .contactChannels-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
@media (max-width: 620px) {
  .contactChannels-grid,
  .form-grid {
    grid-template-columns: 1fr;
  }
  .channel {
    flex-direction: row;
    flex-wrap: wrap;
    align-items: flex-start;
  }
  .channel-icon {
    width: 44px;
    height: 44px;
    border-radius: 12px;
  }
  .channel-body {
    flex: 1;
    min-width: 0;
  }
  .channel-action {
    flex-basis: 100%;
    margin-top: 2px;
    padding-inline-start: 56px;
  }
  .send-btn {
    width: 100%;
  }
}
</style>
