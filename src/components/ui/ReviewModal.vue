<script setup>
import { onBeforeUnmount, onMounted, reactive, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import AppIcon from '@/components/ui/AppIcon.vue'
import { sendMail } from '@/utils/sendMail'

const props = defineProps({
  open: { type: Boolean, default: false },
})
const emit = defineEmits(['close'])

const { t } = useI18n()
const name = ref('')
const email = ref('')
const review = ref('')
const errors = reactive({ name: '', email: '', review: '' })
const sent = ref(false)
const sending = ref(false)
const submitError = ref('')

function reset() {
  name.value = ''
  email.value = ''
  review.value = ''
  errors.name = ''
  errors.email = ''
  errors.review = ''
  sent.value = false
  sending.value = false
  submitError.value = ''
}

let scrollLocked = false
let savedScrollY = 0
let previousHtmlOverflow = ''
let previousBodyOverflow = ''
let previousBodyPosition = ''
let previousBodyTop = ''
let previousBodyWidth = ''

function lockScroll(locked) {
  if (locked === scrollLocked) return
  if (locked) {
    previousHtmlOverflow = document.documentElement.style.overflow
    previousBodyOverflow = document.body.style.overflow
    previousBodyPosition = document.body.style.position
    previousBodyTop = document.body.style.top
    previousBodyWidth = document.body.style.width
    savedScrollY = window.scrollY
    document.documentElement.style.overflow = 'hidden'
    document.body.style.overflow = 'hidden'
    document.body.style.position = 'fixed'
    document.body.style.top = `-${savedScrollY}px`
    document.body.style.width = '100%'
    scrollLocked = true
    return
  }
  document.documentElement.style.overflow = previousHtmlOverflow
  document.body.style.overflow = previousBodyOverflow
  document.body.style.position = previousBodyPosition
  document.body.style.top = previousBodyTop
  document.body.style.width = previousBodyWidth
  window.scrollTo(0, savedScrollY)
  scrollLocked = false
}

watch(
  () => props.open,
  (v) => {
    reset()
    lockScroll(v)
  },
  { immediate: true },
)

function onKeydown(event) {
  if (props.open && event.key === 'Escape') close()
}

onMounted(() => window.addEventListener('keydown', onKeydown))
onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKeydown)
  lockScroll(false)
})

watch([name, email, review], () => {
  errors.name = ''
  errors.email = ''
  errors.review = ''
  sent.value = false
  submitError.value = ''
})

function close() {
  emit('close')
}
function validate() {
  errors.name = !name.value || name.value.length >= 2 ? '' : t('reviews.modal.errors.name')
  errors.email = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value) ? '' : t('reviews.modal.errors.email')
  errors.review = review.value.length >= 10 ? '' : t('reviews.modal.errors.review')
  return !Object.values(errors).some(Boolean)
}
async function submit() {
  if (!validate() || sending.value) return
  const subject = t('reviews.modal.emailSubject')
  const body = t('reviews.modal.emailBody', {
    name: name.value || '—',
    email: email.value,
    review: review.value,
  })
  sending.value = true
  submitError.value = ''
  sent.value = false
  try {
    await sendMail({
      type: 'review',
      name: name.value,
      email: email.value,
      message: review.value,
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
  <Teleport to="body">
    <div v-if="open" class="review-modal" role="dialog" aria-modal="true" @click.self="close">
      <div class="review-panel">
        <div class="panel-head">
          <div>
            <p class="panel-kicker">{{ $t('reviews.leaveReview') }}</p>
            <h3>{{ $t('reviews.modal.title') }}</h3>
            <p class="panel-lead">{{ $t('reviews.modal.lead') }}</p>
          </div>
          <button class="close-btn" type="button" aria-label="Close" @click="close">
            <AppIcon name="close" :size="20" />
          </button>
        </div>

        <form class="review-form" novalidate @submit.prevent="submit">
          <label class="field">
            <span>{{ $t('reviews.modal.name') }}</span>
            <input
              v-model.trim="name"
              class="input"
              :class="{ 'is-invalid': errors.name }"
              type="text"
              autocomplete="name"
            />
            <span v-if="errors.name" class="field-error" role="alert">{{ errors.name }}</span>
          </label>
          <label class="field">
            <span>{{ $t('reviews.modal.email') }} <span class="req">*</span></span>
            <input
              v-model.trim="email"
              class="input"
              :class="{ 'is-invalid': errors.email }"
              required
              type="email"
              autocomplete="email"
              :placeholder="$t('reviews.modal.emailPlaceholder')"
            />
            <span v-if="errors.email" class="field-error" role="alert">{{ errors.email }}</span>
          </label>
          <label class="field">
            <span>{{ $t('reviews.modal.review') }} <span class="req">*</span></span>
            <textarea
              v-model.trim="review"
              class="input area"
              :class="{ 'is-invalid': errors.review }"
              rows="5"
              required
              :placeholder="$t('reviews.modal.placeholder')"
            />
            <span v-if="errors.review" class="field-error" role="alert">{{ errors.review }}</span>
          </label>
          <p v-if="submitError" class="form-error" role="alert">{{ submitError }}</p>
          <p v-if="sent" class="form-confirm" role="status">
            <AppIcon name="check" :size="18" />
            <span>{{ $t('reviews.modal.confirmation') }}</span>
          </p>
          <div class="actions">
            <button type="button" class="btn-cancel" @click="close">{{ $t('reviews.modal.cancel') }}</button>
            <button type="submit" class="btn-send" :disabled="sending">
              {{ sending ? $t('common.sending') : $t('reviews.modal.submit') }}
            </button>
          </div>
        </form>
      </div>
    </div>
  </Teleport>
</template>

<style scoped>
.review-modal {
  position: fixed;
  inset: 0;
  z-index: 1300;
  display: grid;
  place-items: center;
  padding: 20px;
  overflow-y: auto;
  overscroll-behavior: contain;
  background: rgba(8, 12, 20, 0.62);
  backdrop-filter: blur(6px);
}
.review-panel {
  width: min(100%, 560px);
  max-height: calc(100dvh - 40px);
  overflow-y: auto;
  border: 1px solid var(--line);
  border-radius: 24px;
  background: linear-gradient(180deg, color-mix(in srgb, var(--gold) 10%, var(--sf)) 0%, var(--sf) 150px), var(--sf);
  box-shadow: 0 30px 80px -30px rgba(0, 0, 0, 0.55);
}
.panel-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  padding: 28px 28px 0;
}
.panel-kicker {
  margin: 0 0 8px;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--goldd);
}
:global([data-theme='dark'] .panel-kicker) { color: var(--gold2); }
.panel-head h3 {
  margin: 0;
  font-size: clamp(24px, 3vw, 30px);
  color: var(--ink);
  font-family: var(--font-display);
}
.panel-lead {
  margin: 8px 0 0;
  color: var(--mut);
  font-size: 14px;
  line-height: 1.7;
}
.close-btn {
  display: grid;
  place-items: center;
  width: 42px;
  height: 42px;
  flex: none;
  border: 1px solid var(--line);
  border-radius: 12px;
  background: var(--bg);
  color: var(--ink);
  cursor: pointer;
}
.close-btn:hover { border-color: color-mix(in srgb, var(--gold) 55%, var(--line)); color: var(--goldd); }
.review-form { padding: 24px 28px 28px; display: grid; gap: 16px; }
.field { display: grid; gap: 8px; }
.field span { font-size: 12px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; color: var(--mut); }
.input {
  width: 100%;
  padding: 14px 16px;
  border: 1px solid var(--line);
  border-radius: 14px;
  background: var(--bg);
  color: var(--ink);
  font: inherit;
  font-size: 14px;
  outline: none;
  transition: border-color .2s ease, box-shadow .2s ease;
}
.input:focus { border-color: var(--gold); box-shadow: 0 0 0 4px color-mix(in srgb, var(--gold) 18%, transparent); }
.input.is-invalid { border-color: #d64545; }
.field-error { display: block; font-size: 12.5px; line-height: 1.5; color: #c53030; }
.req { color: #d64545; margin-inline-start: 2px; }
.form-confirm { display: flex; align-items: flex-start; gap: 9px; margin: 0; padding: 12px 14px; border: 1px solid color-mix(in srgb, #25a35a 40%, var(--line)); border-radius: 14px; background: color-mix(in srgb, #25a35a 9%, var(--sf)); color: var(--ink); font-size: 13px; line-height: 1.6; }
.form-confirm svg { flex: none; margin-top: 2px; color: #1f8f4d; }
.form-error { margin: 0; font-size: 13px; line-height: 1.5; color: #c53030; }
.area { min-height: 140px; resize: vertical; line-height: 1.7; }
.actions { display: flex; justify-content: flex-end; gap: 12px; margin-top: 6px; flex-wrap: wrap; }
.btn-cancel, .btn-send {
  padding: 13px 20px;
  border-radius: 14px;
  font: inherit;
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
  transition: transform .2s ease, box-shadow .2s ease, border-color .2s ease, background .2s ease;
}
.btn-cancel { border: 1px solid var(--line); background: transparent; color: var(--ink); }
.btn-cancel:hover { transform: translateY(-1px); border-color: color-mix(in srgb, var(--ink) 25%, var(--line)); }
.btn-send {
  border: 1px solid transparent;
  background: linear-gradient(135deg, var(--goldd), var(--gold) 45%, var(--gold2));
  color: #1a1407;
  box-shadow: 0 12px 26px -14px rgba(176, 132, 36, 0.75);
}
.btn-send:hover { transform: translateY(-2px); filter: saturate(1.03) brightness(0.98); }
.btn-send:disabled { opacity: 0.65; cursor: wait; transform: none; }
@media (max-width: 560px) {
  .panel-head, .review-form { padding-left: 20px; padding-right: 20px; }
  .actions { flex-direction: column-reverse; }
  .btn-cancel, .btn-send { width: 100%; }
}
</style>
