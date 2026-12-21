<script setup>
import { reactive, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import AppIcon from '@/components/ui/AppIcon.vue'
import { services } from '@/data/services'
import { useServicesState } from '@/composables/useServicesState'
import {
  EMAIL,
  PHONE_MOBILE_LABEL,
  PHONE_OFFICE,
  PHONE_OFFICE_LABEL,
  whatsappLink,
} from '@/constants/site'
import { sendMail } from '@/utils/sendMail'

const { t } = useI18n()
const { selectedService } = useServicesState()
const form = reactive({ name: '', phone: '', email: '', message: '' })
const errors = reactive({ name: '', phone: '', email: '', message: '' })
const sent = ref(false)
const sending = ref(false)
const submitError = ref('')

const mapQuery = encodeURIComponent('M&S Business Center Al Garhoud Dubai UAE')
const mapEmbed = `https://www.google.com/maps?q=${mapQuery}&output=embed`
const mapLink = 'https://maps.app.goo.gl/Ejzvzn3pbaLtcNKS9?g_st=ic'

watch(form, () => {
  Object.keys(errors).forEach((key) => {
    errors[key] = ''
  })
  sent.value = false
  submitError.value = ''
})

function validate() {
  errors.name = form.name.length >= 2 ? '' : t('contact.errors.name')
  errors.phone = form.phone.replace(/\D/g, '').length >= 7 ? '' : t('contact.errors.phone')
  errors.email = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email) ? '' : t('contact.errors.email')
  errors.message = form.message.length >= 10 ? '' : t('contact.errors.message')
  return !Object.values(errors).some(Boolean)
}

async function submit() {
  if (!validate() || sending.value) return
  const service =
    selectedService.value && selectedService.value !== 'other'
      ? t(`services.items.${selectedService.value}.name`)
      : t('contact.other')
  const subject = t('contact.emailSubject', { name: form.name })
  const body = t('contact.emailBody', {
    name: form.name,
    phone: form.phone,
    email: form.email,
    service,
    message: form.message,
  })
  sending.value = true
  submitError.value = ''
  sent.value = false
  try {
    await sendMail({
      type: 'project',
      name: form.name,
      phone: form.phone,
      email: form.email,
      service,
      subject,
      body,
    })
    sent.value = true
  } catch {
    submitError.value = t('common.sendError')
  } finally {
    sending.value = false
  }
}
</script>

<template>
  <section id="contact" class="section contact-section">
    <div class="container-x">
      <div class="contact-layout">
        <div v-reveal class="contact-info">
          <span class="eyebrow mb-5">{{ $t('contact.visitUs') }}</span>
          <h2 class="h2">{{ $t('contact.heading') }}</h2>
          <p class="lead contact-lead">{{ $t('contact.lead') }}</p>

          <div class="info-list">
            <a class="info-link is-whatsapp" :href="whatsappLink()" target="_blank" rel="noopener">
              <span class="icon-box"><AppIcon name="whatsapp" :size="22" /></span>
              <span class="info-text">
                <span class="label">{{ $t('contact.mobile') }}</span>
                <span class="value" dir="ltr">{{ PHONE_MOBILE_LABEL }}</span>
              </span>
              <span class="arrow" aria-hidden="true"><AppIcon name="arrowUpRight" :size="16" /></span>
            </a>
            <a class="info-link is-phone" :href="`tel:${PHONE_OFFICE}`">
              <span class="icon-box"><AppIcon name="phone" :size="20" /></span>
              <span class="info-text">
                <span class="label">{{ $t('contact.office') }}</span>
                <span class="value" dir="ltr">{{ PHONE_OFFICE_LABEL }}</span>
              </span>
            </a>
            <a class="info-link is-email" :href="`mailto:${EMAIL}`">
              <span class="icon-box"><AppIcon name="mail" :size="20" /></span>
              <span class="info-text">
                <span class="label">{{ $t('contact.email') }}</span>
                <span class="value">{{ EMAIL }}</span>
              </span>
            </a>
            <a
              class="info-link is-location"
              :href="mapLink"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span class="icon-box"><AppIcon name="mapPin" :size="20" /></span>
              <span class="info-text">
                <span class="label">{{ $t('contact.location') }}</span>
                <span class="value">{{ $t('contact.locationValue') }}</span>
              </span>
              <span class="arrow" aria-hidden="true"
                ><AppIcon name="arrowUpRight" :size="16"
              /></span>
            </a>
          </div>
        </div>

        <form v-reveal="90" class="quote-form" novalidate @submit.prevent="submit">
          <div class="form-top">
            <p class="form-tag">{{ $t('pages.contactPage.formEyebrow') }}</p>
            <h3 class="form-heading">{{ $t('contact.heading') }}</h3>
          </div>
          <div class="form-row">
            <label class="field">
              <span class="field-label">{{ $t('contact.name') }} <span class="req">*</span></span>
              <input
                v-model.trim="form.name"
                class="input"
                :class="{ 'is-invalid': errors.name }"
                required
                autocomplete="name"
                :placeholder="$t('contact.name')"
              />
              <span v-if="errors.name" class="field-error" role="alert">{{ errors.name }}</span>
            </label>
            <label class="field">
              <span class="field-label">{{ $t('contact.phone') }} <span class="req">*</span></span>
              <input
                v-model.trim="form.phone"
                class="input"
                :class="{ 'is-invalid': errors.phone }"
                required
                type="tel"
                inputmode="tel"
                autocomplete="tel"
                :placeholder="$t('contact.phone')"
              />
              <span v-if="errors.phone" class="field-error" role="alert">{{ errors.phone }}</span>
            </label>
          </div>
          <div class="form-row">
            <label class="field">
              <span class="field-label">{{ $t('pages.contactPage.email') }} <span class="req">*</span></span>
              <input
                v-model.trim="form.email"
                class="input"
                :class="{ 'is-invalid': errors.email }"
                required
                type="email"
                autocomplete="email"
                :placeholder="EMAIL"
              />
              <span v-if="errors.email" class="field-error" role="alert">{{ errors.email }}</span>
            </label>
            <label class="field">
              <span class="field-label">{{ $t('contact.service') }}</span>
              <select v-model="selectedService" class="input">
                <option value="">{{ $t('contact.service') }}</option>
                <option v-for="s in services" :key="s.id" :value="s.id">
                  {{ $t(`services.items.${s.id}.name`) }}
                </option>
                <option value="other">{{ $t('contact.other') }}</option>
              </select>
            </label>
          </div>
          <label class="field">
            <span class="field-label">{{ $t('contact.message') }} <span class="req">*</span></span>
            <textarea
              v-model.trim="form.message"
              class="input input-area"
              :class="{ 'is-invalid': errors.message }"
              rows="5"
              :placeholder="$t('contact.message')"
            />
            <span v-if="errors.message" class="field-error" role="alert">{{ errors.message }}</span>
          </label>
          <p v-if="submitError" class="form-error" role="alert">{{ submitError }}</p>
          <p v-if="sent" class="form-confirm" role="status">
            <AppIcon name="check" :size="18" />
            <span>{{ $t('contact.confirmation') }}</span>
          </p>
          <button class="btn btn-gold send-btn" type="submit" :disabled="sending">
            <AppIcon name="mail" :size="18" />
            <span>{{ sending ? $t('common.sending') : $t('contact.send') }}</span>
          </button>
        </form>
      </div>

      <div v-reveal class="map-card">
        <div class="map-info">
          <span class="map-tag">{{ $t('contact.location') }}</span>
          <h3 class="map-heading">{{ $t('contact.visitUs') }}</h3>
          <p class="map-text">{{ $t('contact.locationValue') }}</p>
          <a class="map-btn" :href="mapLink" target="_blank" rel="noopener noreferrer">
            <span>{{ $t('contact.directions') }}</span>
            <AppIcon name="arrowUpRight" :size="16" />
          </a>
        </div>
        <div class="map-box">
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
      </div>
    </div>
  </section>
</template>

<style scoped>
.contact-section {
  position: relative;
  overflow: hidden;
  background:
    radial-gradient(
      ellipse 42% 38% at 0% 0%,
      color-mix(in srgb, var(--gold) 10%, transparent),
      transparent 70%
    ),
    radial-gradient(
      ellipse 40% 42% at 100% 12%,
      color-mix(in srgb, #25d366 7%, transparent),
      transparent 72%
    ),
    linear-gradient(180deg, var(--bg) 0%, color-mix(in srgb, var(--alt) 35%, var(--bg)) 100%);
}
.contact-layout {
  display: grid;
  grid-template-columns: minmax(0, 0.95fr) minmax(0, 1.05fr);
  gap: 34px;
  align-items: stretch;
}
.contact-lead {
  margin-bottom: 30px;
  max-width: 520px;
}

.info-list {
  display: grid;
  gap: 14px;
}
.info-link {
  --accent: var(--gold);
  --soft: color-mix(in srgb, var(--gold) 14%, transparent);
  --border: color-mix(in srgb, var(--gold) 45%, transparent);
  --deep: var(--goldd);
  position: relative;
  display: flex;
  align-items: flex-start;
  gap: 16px;
  overflow: hidden;
  padding: 18px 20px 18px 23px;
  border: 1px solid color-mix(in srgb, var(--line) 90%, transparent);
  border-radius: 18px;
  background:
    linear-gradient(110deg, var(--soft) 0%, transparent 55%),
    color-mix(in srgb, var(--sf) 94%, var(--bg));
  color: inherit;
  text-decoration: none;
  box-shadow: 0 10px 28px -24px var(--sh);
  transition:
    transform 0.28s ease,
    border-color 0.28s ease,
    box-shadow 0.28s ease;
}
.info-link::before {
  content: '';
  position: absolute;
  inset-inline-start: 0;
  top: 14px;
  bottom: 14px;
  width: 3px;
  border-radius: 999px;
  background: linear-gradient(180deg, var(--accent), var(--deep));
}
.is-whatsapp {
  --accent: #25d366;
  --soft: color-mix(in srgb, #25d366 13%, transparent);
  --border: color-mix(in srgb, #25d366 45%, transparent);
  --deep: #128c4b;
}
.is-phone {
  --accent: #2fb5c9;
  --soft: color-mix(in srgb, #2fb5c9 13%, transparent);
  --border: color-mix(in srgb, #2fb5c9 45%, transparent);
  --deep: #0a5088;
}
.is-email {
  --accent: #d97706;
  --soft: color-mix(in srgb, #d97706 12%, transparent);
  --border: color-mix(in srgb, #d97706 45%, transparent);
  --deep: #92400e;
}
.is-location {
  --accent: #f59e0b;
  --soft: color-mix(in srgb, #f59e0b 13%, transparent);
  --border: color-mix(in srgb, #f59e0b 45%, transparent);
  --deep: #b45309;
}
.info-link:hover {
  transform: translateY(-4px);
  border-color: var(--border);
  box-shadow: 0 22px 44px -26px color-mix(in srgb, var(--deep) 45%, transparent);
}
.info-link:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 3px;
}
.icon-box {
  display: grid;
  place-items: center;
  flex: none;
  width: 48px;
  height: 48px;
  border-radius: 14px;
  color: #fff;
  background: linear-gradient(140deg, var(--accent), var(--deep));
  border: 1px solid color-mix(in srgb, var(--accent) 40%, #fff);
  box-shadow: 0 12px 24px -12px var(--deep);
  transition:
    transform 0.3s ease,
    box-shadow 0.3s ease;
}
.info-link:hover .icon-box {
  transform: translateY(-2px) scale(1.06);
  box-shadow: 0 16px 28px -12px var(--deep);
}
.info-text {
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
  padding-top: 1px;
}
.label {
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--mut);
}
.value {
  font-size: 15px;
  line-height: 1.7;
  color: var(--ink);
  overflow-wrap: anywhere;
}
.is-location .value {
  max-width: 34ch;
}
.arrow {
  margin-inline-start: auto;
  margin-top: 4px;
  color: var(--mut);
  flex: none;
  transition:
    transform 0.25s ease,
    color 0.25s ease;
}
.info-link:hover .arrow {
  color: var(--deep);
  transform: translate(2px, -2px);
}
[dir='rtl'] .info-link:hover .arrow {
  transform: translate(-2px, -2px);
}

.quote-form {
  position: relative;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 32px 30px;
  border: 1px solid color-mix(in srgb, var(--line) 90%, transparent);
  border-radius: 26px;
  background:
    linear-gradient(180deg, color-mix(in srgb, var(--gold) 6%, var(--sf)) 0%, var(--sf) 150px),
    color-mix(in srgb, var(--sf) 96%, var(--bg));
  box-shadow: 0 24px 56px -36px var(--sh);
  transition:
    border-color 0.3s ease,
    box-shadow 0.3s ease;
}
.quote-form::before {
  content: '';
  position: absolute;
  inset-inline: 30px;
  top: 0;
  height: 3px;
  border-radius: 0 0 8px 8px;
  background: linear-gradient(90deg, transparent, var(--gold), transparent);
}
.quote-form:focus-within {
  border-color: color-mix(in srgb, var(--gold) 45%, var(--line));
  box-shadow: 0 30px 62px -34px var(--sh);
}
.form-top {
  margin-bottom: 6px;
}
.form-tag {
  margin: 0 0 8px;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--goldd);
}
:global([data-theme='dark'] .form-tag) {
  color: var(--gold-light);
}
.form-heading {
  margin: 0;
  font-size: clamp(24px, 3vw, 30px);
  font-weight: 700;
  color: var(--ink);
  font-family: var(--font-display);
  line-height: 1.2;
}
.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}
.field {
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-width: 0;
}
.field-label {
  font-size: 13px;
  font-weight: 600;
  color: var(--ink);
}
.input {
  width: 100%;
  min-width: 0;
  max-width: 100%;
  padding: 14px 16px;
  border: 1px solid color-mix(in srgb, var(--line) 95%, transparent);
  border-radius: 14px;
  background: var(--bg);
  color: var(--ink);
  font: inherit;
  font-size: 14px;
  transition:
    border-color 0.2s,
    box-shadow 0.2s,
    background-color 0.2s;
}
.input::placeholder {
  color: color-mix(in srgb, var(--mut) 72%, transparent);
}
.input:focus {
  outline: 0;
  border-color: color-mix(in srgb, var(--gold) 70%, var(--line));
  box-shadow: 0 0 0 4px color-mix(in srgb, var(--gold) 14%, transparent);
  background: var(--sf);
}
.input-area {
  resize: vertical;
  min-height: 136px;
  line-height: 1.75;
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
.req { color: #d64545; margin-inline-start: 2px; }
.form-confirm {
  display: flex;
  align-items: flex-start;
  gap: 9px;
  margin: 0;
  padding: 13px 15px;
  border: 1px solid color-mix(in srgb, #25a35a 40%, var(--line));
  border-radius: 14px;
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
.send-btn {
  margin-top: 8px;
  align-self: flex-start;
  min-width: 220px;
  justify-content: center;
}
.send-btn:disabled {
  opacity: 0.65;
  cursor: wait;
}

.map-card {
  margin-top: 30px;
  display: grid;
  grid-template-columns: minmax(0, 360px) minmax(0, 1fr);
  min-height: 400px;
  border: 1px solid color-mix(in srgb, var(--line) 90%, transparent);
  border-radius: 26px;
  overflow: hidden;
  background: var(--sf);
  box-shadow: 0 24px 56px -36px var(--sh);
}
.map-info {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 14px;
  padding: 40px 34px;
  background:
    linear-gradient(180deg, color-mix(in srgb, var(--gold) 7%, transparent), transparent 38%),
    var(--sf);
  border-inline-end: 1px solid var(--line);
}
.map-tag {
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--goldd);
}
:global([data-theme='dark'] .map-tag) {
  color: var(--gold-light);
}
.map-heading {
  margin: 0;
  font-family: var(--font-display);
  font-size: clamp(28px, 3vw, 38px);
  line-height: 1.15;
  color: var(--ink);
  max-width: 10ch;
}
.map-text {
  margin: 0;
  font-size: 15px;
  line-height: 1.9;
  color: var(--mut);
  max-width: 30ch;
}
.map-btn {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  align-self: flex-start;
  margin-top: 10px;
  padding: 13px 20px;
  border-radius: 14px;
  border: 1px solid color-mix(in srgb, #f59e0b 45%, var(--line));
  background: color-mix(in srgb, #f59e0b 9%, transparent);
  color: var(--ink);
  font-size: 14px;
  font-weight: 700;
  text-decoration: none;
  transition:
    background-color 0.25s ease,
    border-color 0.25s ease,
    transform 0.25s ease,
    color 0.25s ease,
    box-shadow 0.25s ease;
}
.map-btn:hover {
  background: color-mix(in srgb, #f59e0b 16%, transparent);
  border-color: #f59e0b;
  color: #b45309;
  transform: translateY(-2px);
  box-shadow: 0 14px 28px -18px #b45309;
}
:global([data-theme='dark'] .map-btn:hover) {
  color: #fbbf24;
}
.map-box {
  position: relative;
  min-width: 0;
  min-height: 400px;
  background: #eef2f6;
}
:global([data-theme='dark'] .map-box) {
  background: #1a2333;
}
.map-label {
  position: absolute;
  top: 18px;
  right: 18px;
  z-index: 2;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 10px 14px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.94);
  border: 1px solid rgba(15, 23, 42, 0.08);
  box-shadow: 0 10px 24px -16px rgba(0, 0, 0, 0.35);
  color: #1f2937;
  font-size: 12px;
  font-weight: 700;
  backdrop-filter: blur(8px);
}
:global([dir='rtl'] .map-label) {
  right: auto;
  left: 18px;
}
.map-frame {
  display: block;
  width: 100%;
  height: 100%;
  min-height: 400px;
  border: 0;
}

@media (max-width: 1060px) {
  .contact-layout {
    grid-template-columns: 1fr;
  }
  .map-card {
    grid-template-columns: 1fr;
    min-height: auto;
  }
  .map-info {
    border-inline-end: 0;
    border-bottom: 1px solid var(--line);
    padding: 30px 24px;
  }
  .map-heading,
  .map-text {
    max-width: none;
  }
}
@media (max-width: 640px) {
  .quote-form {
    padding: 22px 18px;
  }
  .form-row {
    grid-template-columns: 1fr;
  }
  .send-btn {
    width: 100%;
  }
  .map-box,
  .map-frame {
    min-height: 320px;
  }
  .map-label {
    top: 14px;
    right: 14px;
  }
  :global([dir='rtl'] .map-label) {
    left: 14px;
  }
}
</style>
