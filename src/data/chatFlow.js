import { services } from '@/data/services'

/** A short, curated selection so the chat stays quick. */
const featuredIds = ['villa', 'apartment', 'kitchen', 'ac', 'plumbing', 'painting']

export const serviceOptions = featuredIds
  .map((id) => services.find((s) => s.id === id))
  .filter(Boolean)
  .map((s) => ({ value: s.id, labelKey: `services.items.${s.id}.name` }))

export const timelineOptions = [
  { value: 'asap', labelKey: 'chat.opt.asap' },
  { value: 'week', labelKey: 'chat.opt.thisWeek' },
  { value: 'month', labelKey: 'chat.opt.thisMonth' },
  { value: 'flexible', labelKey: 'chat.opt.flexible' },
]

export const stagePrompts = {
  details: 'chat.details',
  location: 'chat.location',
  timeline: 'chat.timeline',
  name: 'chat.name',
  summary: 'chat.summary',
}

export const timelineLabelKey = (value) =>
  timelineOptions.find((o) => o.value === value)?.labelKey
