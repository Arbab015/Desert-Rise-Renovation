<script setup>
import { computed, nextTick, onBeforeUnmount, reactive, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import AppIcon from '@/components/ui/AppIcon.vue'
import logoLight from '@/assets/images/logo-light.webp'
import {
  serviceOptions,
  stagePrompts,
  timelineOptions,
} from '@/data/chatFlow'
import { chatOpen, closeChat } from '@/composables/useChat'
import { whatsappLink } from '@/constants/site'

const { t } = useI18n()

const stage = ref('need')
const answers = reactive({
  service: '',
  details: '',
  location: '',
  timeline: '',
  timelineLabel: '',
  name: '',
})
const messages = ref([])
const typing = ref(false)
const input = ref('')
const scroller = ref(null)
const textInput = ref(null)
let started = false
let timer = null

const isSummary = computed(() => stage.value === 'summary')
const canSkip = computed(() => !typing.value && ['details', 'location'].includes(stage.value))
const serviceLabel = computed(() =>
  answers.service ? t(`services.items.${answers.service}.name`) : '',
)
const timelineText = computed(() => answers.timelineLabel || t('chat.opt.unspecified'))

const options = computed(() => {
  if (typing.value) return []
  if (stage.value === 'need') {
    return [
      ...serviceOptions.map((o) => ({ value: o.value, label: t(o.labelKey), kind: 'service' })),
      { value: 'other', label: t('chat.opt.other'), kind: 'other' },
    ]
  }
  if (stage.value === 'timeline') {
    return timelineOptions.map((o) => ({ value: o.value, label: t(o.labelKey), kind: 'timeline' }))
  }
  return []
})

const summary = computed(() => {
  const rows = []
  if (answers.service) rows.push({ label: t('chat.msg.service'), value: serviceLabel.value })
  rows.push({ label: t('chat.msg.details'), value: answers.details || '—' })
  rows.push({ label: t('chat.msg.location'), value: answers.location || '—' })
  rows.push({ label: t('chat.msg.timeline'), value: timelineText.value })
  rows.push({ label: t('chat.msg.name'), value: answers.name || '—' })
  return rows
})

function scrollDown() {
  nextTick(() => {
    const el = scroller.value
    if (el) el.scrollTop = el.scrollHeight
  })
}

function pushMessage(from, text) {
  messages.value.push({ id: Date.now() + Math.random(), from, text })
  scrollDown()
}

function delay(ms) {
  return new Promise((resolve) => {
    timer = setTimeout(resolve, ms)
  })
}

function focusInput() {
  if (isSummary.value) return
  nextTick(() => textInput.value?.focus())
}

async function enterStage(id) {
  stage.value = id
  const prompt = stagePrompts[id]
  if (!prompt) return
  typing.value = true
  scrollDown()
  await delay(520)
  typing.value = false
  pushMessage('bot', t(prompt))
  focusInput()
}

async function greet() {
  typing.value = true
  scrollDown()
  await delay(380)
  typing.value = false
  pushMessage('bot', t('chat.welcome'))
  typing.value = true
  scrollDown()
  await delay(560)
  typing.value = false
  pushMessage('bot', t('chat.hint'))
  focusInput()
}

function start() {
  if (timer) clearTimeout(timer)
  typing.value = false
  messages.value = []
  Object.keys(answers).forEach((key) => (answers[key] = ''))
  stage.value = 'need'
  input.value = ''
  greet()
}

function choose(option) {
  if (typing.value || stage.value === 'summary') return
  pushMessage('user', option.label)

  if (option.kind === 'service') {
    answers.service = option.value
    enterStage('details')
    return
  }
  if (option.kind === 'timeline') {
    answers.timeline = option.value
    answers.timelineLabel = option.label
    enterStage('name')
    return
  }
  enterStage('details')
}

function sendText() {
  const value = input.value.trim()
  if (!value || typing.value || isSummary.value) return
  pushMessage('user', value)
  input.value = ''

  switch (stage.value) {
    case 'need':
      answers.details = value
      enterStage('location')
      break
    case 'details':
      answers.details = value
      enterStage('location')
      break
    case 'location':
      answers.location = value
      enterStage('timeline')
      break
    case 'timeline':
      answers.timeline = 'custom'
      answers.timelineLabel = value
      enterStage('name')
      break
    case 'name':
      answers.name = value
      enterStage('summary')
      break
  }
}

function skip() {
  if (!canSkip.value) return
  pushMessage('user', t('chat.skipped'))
  if (stage.value === 'details') {
    answers.details = ''
    enterStage('location')
  } else {
    answers.location = ''
    enterStage('timeline')
  }
}

function buildMessage() {
  const lines = [t('chat.msg.title')]
  if (answers.name) lines.push(`${t('chat.msg.name')}: ${answers.name}`)
  if (serviceLabel.value) lines.push(`${t('chat.msg.service')}: ${serviceLabel.value}`)
  if (answers.details) lines.push(`${t('chat.msg.details')}: ${answers.details}`)
  if (answers.location) lines.push(`${t('chat.msg.location')}: ${answers.location}`)
  if (answers.timelineLabel) lines.push(`${t('chat.msg.timeline')}: ${answers.timelineLabel}`)
  lines.push('', t('chat.msg.footer'))
  return lines.join('\n')
}

function sendWhatsApp() {
  window.open(whatsappLink(buildMessage()), '_blank', 'noopener')
}

function restart() {
  start()
}

watch(chatOpen, (open) => {
  if (open && !started) {
    started = true
    start()
  }
  if (!open) input.value = ''
})

watch([typing, stage], ([isTyping]) => {
  if (!isTyping && stage.value !== 'summary') focusInput()
})

onBeforeUnmount(() => {
  if (timer) clearTimeout(timer)
})
</script>

<template>
  <Transition name="chat">
    <section
      v-if="chatOpen"
      class="chat-widget"
      role="dialog"
      aria-modal="true"
      :aria-label="$t('chat.title')"
    >
      <header class="chat-head">
        <span class="chat-brand">
          <img :src="logoLight" alt="Desert Rise Renovation" class="chat-logo" />
        </span>
        <div class="chat-id">
          <strong>{{ $t('chat.title') }}</strong>
          <span class="chat-status"><i /> {{ $t('chat.online') }}</span>
        </div>
        <button class="chat-icon-btn" type="button" :aria-label="$t('chat.restart')" @click="restart">
          <AppIcon name="cycle" :size="17" />
        </button>
        <button class="chat-icon-btn" type="button" :aria-label="$t('chat.close')" @click="closeChat">
          <AppIcon name="close" :size="17" />
        </button>
      </header>

      <div ref="scroller" class="chat-body" aria-live="polite">
        <div v-for="m in messages" :key="m.id" class="msg" :class="m.from">
          <div class="bubble" dir="auto">{{ m.text }}</div>
        </div>
        <div v-if="typing" class="msg bot">
          <div class="bubble typing"><i /><i /><i /></div>
        </div>

        <div v-if="isSummary && !typing" class="chat-summary">
          <ul>
            <li v-for="row in summary" :key="row.label">
              <span>{{ row.label }}</span>
              <strong dir="auto">{{ row.value }}</strong>
            </li>
          </ul>
        </div>
      </div>

      <footer class="chat-foot">
        <div v-if="!typing && options.length" class="chat-options">
          <button
            v-for="o in options"
            :key="o.value"
            type="button"
            :class="`opt-${o.kind}`"
            @click="choose(o)"
          >
            {{ o.label }}
          </button>
        </div>

        <form v-if="!isSummary" class="chat-input" @submit.prevent="sendText">
          <input
            ref="textInput"
            v-model="input"
            type="text"
            :placeholder="$t('chat.placeholder')"
            :disabled="typing"
            autocomplete="off"
          />
          <button type="submit" :aria-label="$t('chat.send')" :disabled="!input.trim() || typing">
            <AppIcon name="arrow" :size="18" />
          </button>
        </form>
        <button v-if="canSkip" type="button" class="chat-skip" @click="skip">
          {{ $t('chat.skip') }}
        </button>

        <div v-if="isSummary && !typing" class="chat-final">
          <button type="button" class="chat-wa" @click="sendWhatsApp">
            <AppIcon name="whatsapp" :size="18" /> {{ $t('chat.sendWhatsApp') }}
          </button>
          <button type="button" class="chat-again" @click="restart">{{ $t('chat.startOver') }}</button>
        </div>
      </footer>
    </section>
  </Transition>
</template>

<style scoped>
.chat-widget {
  position: fixed;
  inset-inline-end: 16px;
  inset-block-end: 96px;
  z-index: 70;
  display: flex;
  flex-direction: column;
  width: min(400px, calc(100vw - 32px));
  max-height: min(80vh, 660px);
  overflow: hidden;
  border: 1px solid color-mix(in srgb, var(--gold) 26%, var(--line));
  border-radius: 22px;
  background: var(--sf);
  box-shadow:
    0 36px 80px -32px rgba(0, 0, 0, 0.6),
    0 0 0 1px rgba(255, 255, 255, 0.04);
}

/* Header */
.chat-head {
  display: flex;
  align-items: center;
  gap: 11px;
  padding: 12px 14px;
  color: #fff;
  background:
    radial-gradient(ellipse 70% 140% at 0% 0%, rgb(217 176 74 / 0.22), transparent 60%),
    linear-gradient(135deg, var(--blk2), var(--blk));
  border-bottom: 1px solid rgba(217, 176, 74, 0.32);
}
.chat-brand {
  display: grid;
  flex: none;
  place-items: center;
  height: 40px;
  padding: 0 10px;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.12);
}
.chat-logo {
  display: block;
  width: auto;
  height: 26px;
  max-width: 124px;
  object-fit: contain;
}
.chat-id {
  display: flex;
  flex-direction: column;
  margin-inline-end: auto;
  line-height: 1.25;
}
.chat-id strong {
  font-size: 14.5px;
  letter-spacing: 0.01em;
}
.chat-status {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 11.5px;
  color: rgba(255, 255, 255, 0.7);
}
.chat-status i {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #37d67a;
  box-shadow: 0 0 0 3px rgba(55, 214, 122, 0.18);
}
.chat-icon-btn {
  display: grid;
  flex: none;
  place-items: center;
  width: 32px;
  height: 32px;
  padding: 0;
  border: 0;
  border-radius: 50%;
  cursor: pointer;
  color: rgba(255, 255, 255, 0.75);
  background: rgba(255, 255, 255, 0.08);
  transition:
    background-color 0.2s,
    color 0.2s,
    transform 0.2s;
}
.chat-icon-btn:hover {
  color: #fff;
  background: rgba(255, 255, 255, 0.16);
  transform: translateY(-1px);
}

/* Body */
.chat-body {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 10px;
  min-height: 190px;
  padding: 16px 14px;
  overflow-y: auto;
  background:
    radial-gradient(ellipse 70% 40% at 100% 0%, color-mix(in srgb, var(--gold) 8%, transparent), transparent 70%),
    var(--bg);
}
.msg {
  display: flex;
}
.msg.user {
  justify-content: flex-end;
}
.bubble {
  max-width: 85%;
  padding: 10px 13px;
  border-radius: 15px;
  font-size: 13.5px;
  line-height: 1.55;
  white-space: pre-line;
  overflow-wrap: anywhere;
}
.msg.bot .bubble {
  color: var(--ink);
  background: var(--sf);
  border: 1px solid var(--line);
  border-start-start-radius: 5px;
  box-shadow: 0 10px 24px -22px var(--sh);
}
.msg.user .bubble {
  color: #14110a;
  font-weight: 600;
  background: linear-gradient(140deg, var(--gold2), var(--goldd));
  border-start-end-radius: 5px;
}
.bubble.typing {
  display: inline-flex;
  gap: 4px;
  padding: 13px 14px;
}
.bubble.typing i {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--mut);
  animation: chat-blink 1.2s infinite;
}
.bubble.typing i:nth-child(2) {
  animation-delay: 0.2s;
}
.bubble.typing i:nth-child(3) {
  animation-delay: 0.4s;
}

/* Summary */
.chat-summary {
  margin-top: 4px;
  padding: 13px 14px;
  border: 1px dashed color-mix(in srgb, var(--gold) 60%, var(--line));
  border-radius: 14px;
  background: linear-gradient(120deg, color-mix(in srgb, var(--gold) 8%, var(--sf)), var(--sf) 70%);
}
.chat-summary ul {
  display: flex;
  flex-direction: column;
  gap: 9px;
}
.chat-summary li {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  font-size: 12.5px;
  line-height: 1.4;
}
.chat-summary li span {
  flex: none;
  color: var(--mut);
}
.chat-summary li strong {
  text-align: end;
  word-break: break-word;
}

/* Footer */
.chat-foot {
  display: flex;
  flex-direction: column;
  gap: 9px;
  padding: 12px 12px 14px;
  border-top: 1px solid var(--line);
  background: var(--sf);
}
.chat-options {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.chat-options button {
  padding: 8px 13px;
  border: 1px solid var(--line);
  border-radius: 999px;
  cursor: pointer;
  font-family: inherit;
  font-size: 12.5px;
  font-weight: 600;
  color: var(--ink);
  background: var(--alt);
  transition:
    border-color 0.2s,
    color 0.2s,
    background-color 0.2s,
    transform 0.2s;
}
.chat-options button:hover {
  transform: translateY(-1px);
  color: var(--goldd);
  border-color: var(--gold);
  background: color-mix(in srgb, var(--gold) 10%, var(--alt));
}
:global([data-theme='dark'] .chat-options button:hover) {
  color: var(--gold2);
}
.chat-options .opt-other {
  border-style: dashed;
  color: var(--mut);
}

.chat-input {
  display: flex;
  gap: 8px;
}
.chat-input input {
  flex: 1;
  min-width: 0;
  padding: 11px 15px;
  border: 1px solid var(--line);
  border-radius: 999px;
  outline: none;
  font-family: inherit;
  font-size: 13.5px;
  color: var(--ink);
  background: var(--alt);
  transition:
    border-color 0.2s,
    box-shadow 0.2s;
}
.chat-input input:focus {
  border-color: var(--gold);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--gold) 18%, transparent);
}
.chat-input input:disabled {
  opacity: 0.6;
}
.chat-input button {
  display: grid;
  flex: none;
  place-items: center;
  width: 42px;
  height: 42px;
  border: 0;
  border-radius: 50%;
  cursor: pointer;
  color: #14110a;
  background: linear-gradient(145deg, #f3d97a, #d4a634);
  box-shadow: 0 12px 24px -12px rgba(168, 131, 42, 0.7);
  transition:
    transform 0.2s,
    filter 0.2s;
}
.chat-input button:hover:not(:disabled) {
  transform: translateY(-1px) scale(1.03);
  filter: brightness(1.04);
}
.chat-input button:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

.chat-skip {
  align-self: flex-start;
  padding: 0;
  border: 0;
  cursor: pointer;
  font-family: inherit;
  font-size: 12px;
  color: var(--mut);
  text-decoration: underline;
  background: none;
}
.chat-final {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.chat-wa {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 12px 16px;
  border: 0;
  border-radius: 12px;
  cursor: pointer;
  font-family: inherit;
  font-size: 13.5px;
  font-weight: 700;
  color: #fff;
  background: linear-gradient(120deg, #128c4b, #25d366);
  box-shadow: 0 14px 26px -16px rgba(18, 140, 75, 0.8);
}
.chat-again {
  padding: 9px 16px;
  border: 1px solid var(--line);
  border-radius: 12px;
  cursor: pointer;
  font-family: inherit;
  font-size: 13px;
  color: var(--ink);
  background: none;
}

/* Motion */
.chat-enter-active,
.chat-leave-active {
  transition:
    opacity 0.25s ease,
    transform 0.32s cubic-bezier(0.22, 1, 0.36, 1);
}
.chat-enter-from,
.chat-leave-to {
  opacity: 0;
  transform: translateY(16px) scale(0.97);
}

@keyframes chat-blink {
  0%,
  80%,
  100% {
    opacity: 0.25;
    transform: translateY(0);
  }
  40% {
    opacity: 1;
    transform: translateY(-2px);
  }
}

@media (max-width: 575px) {
  .chat-widget {
    inset-inline: 12px;
    inset-block-end: 84px;
    width: auto;
    max-height: 78vh;
  }
}

@media (prefers-reduced-motion: reduce) {
  .bubble.typing i {
    animation: none;
  }
  .chat-enter-active,
  .chat-leave-active {
    transition: none;
  }
}
</style>
