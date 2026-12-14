<script setup>
import { ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import AppIcon from '@/components/ui/AppIcon.vue'
import { whatsappLink } from '@/constants/site'

const props = defineProps({
  open: { type: Boolean, default: false },
})
const emit = defineEmits(['close'])

const { t } = useI18n()
const name = ref('')
const review = ref('')

watch(
  () => props.open,
  (v) => {
    if (v) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
      name.value = ''
      review.value = ''
    }
  },
)

function close() {
  emit('close')
}
function submit() {
  const who = name.value.trim() ? `Name: ${name.value.trim()}\n` : ''
  const text = `Hello Desert Rise Renovation,\nI would like to leave a review.\n\n${who}Review:\n${review.value.trim()}`
  window.open(whatsappLink(text), '_blank', 'noopener')
  close()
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

        <form class="review-form" @submit.prevent="submit">
          <label class="field">
            <span>{{ $t('reviews.modal.name') }}</span>
            <input v-model.trim="name" class="input" type="text" autocomplete="name" />
          </label>
          <label class="field">
            <span>{{ $t('reviews.modal.review') }}</span>
            <textarea
              v-model.trim="review"
              class="input area"
              rows="5"
              required
              :placeholder="$t('reviews.modal.placeholder')"
            />
          </label>
          <div class="actions">
            <button type="button" class="btn-cancel" @click="close">{{ $t('reviews.modal.cancel') }}</button>
            <button type="submit" class="btn-send">{{ $t('reviews.modal.submit') }}</button>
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
  background: rgba(8, 12, 20, 0.62);
  backdrop-filter: blur(6px);
}
.review-panel {
  width: min(100%, 560px);
  border: 1px solid var(--line);
  border-radius: 24px;
  background: linear-gradient(180deg, color-mix(in srgb, var(--gold) 10%, var(--sf)) 0%, var(--sf) 150px), var(--sf);
  box-shadow: 0 30px 80px -30px rgba(0, 0, 0, 0.55);
  overflow: hidden;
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
@media (max-width: 560px) {
  .panel-head, .review-form { padding-left: 20px; padding-right: 20px; }
  .actions { flex-direction: column-reverse; }
  .btn-cancel, .btn-send { width: 100%; }
}
</style>
