<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

const props = defineProps({
  member: { type: Object, required: true },
  featured: { type: Boolean, default: false },
})

const { t } = useI18n()
const roleLabel = computed(() =>
  props.member.roleKey ? t(`pages.team.roles.${props.member.roleKey}`) : props.member.role,
)
const bio = computed(() =>
  props.member.roleKey ? t(`pages.team.members.${props.member.roleKey}.bio`) : '',
)
</script>

<template>
  <article class="tp" :class="{ 'is-featured': featured }">
    <div class="tp-media">
      <img :src="member.photo" :alt="member.name" loading="lazy" decoding="async" />
      <span class="tp-shade" aria-hidden="true" />
      <span v-if="featured" class="tp-flag">{{ $t('pages.team.leadBadge') }}</span>

      <div class="tp-caption">
        <span class="tp-role">{{ roleLabel }}</span>
        <h3 class="tp-name">{{ member.name }}</h3>
      </div>
    </div>

    <div class="tp-body">
      <span class="tp-accent" aria-hidden="true" />
      <p class="tp-bio">{{ bio }}</p>
    </div>
  </article>
</template>

<style scoped>
.tp {
  position: relative;
  display: flex;
  flex-direction: column;
  height: 100%;
  overflow: hidden;
  border: 1px solid var(--line);
  border-radius: 24px;
  background: var(--sf);
  box-shadow: 0 22px 48px -32px var(--sh);
  transition:
    transform 0.5s cubic-bezier(0.22, 1, 0.36, 1),
    box-shadow 0.5s ease,
    border-color 0.5s ease;
}
.tp::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: 4;
  border-radius: inherit;
  padding: 1.5px;
  background: linear-gradient(150deg, var(--gold2), transparent 45%, var(--goldd));
  -webkit-mask:
    linear-gradient(#000 0 0) content-box,
    linear-gradient(#000 0 0);
  -webkit-mask-composite: xor;
  mask-composite: exclude;
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.5s ease;
}
.tp:hover {
  transform: translateY(-8px);
  border-color: transparent;
  box-shadow: 0 38px 68px -34px color-mix(in srgb, var(--goldd) 42%, var(--sh));
}
.tp:hover::before {
  opacity: 1;
}

/* Media + name overlay */
.tp-media {
  position: relative;
  flex: none;
  aspect-ratio: 4 / 4.5;
  overflow: hidden;
  background: radial-gradient(circle at 50% 28%, var(--tint), var(--blk3) 78%);
}
.tp-media img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: top center;
  transform: scale(1.01);
  filter: saturate(0.95);
  transition:
    transform 0.85s cubic-bezier(0.22, 1, 0.36, 1),
    filter 0.5s ease;
}
.tp:hover .tp-media img {
  transform: scale(1.07);
  filter: saturate(1.05);
}
.tp-shade {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    180deg,
    rgb(7 11 22 / 0.04) 0%,
    transparent 42%,
    rgb(7 11 22 / 0.5) 74%,
    rgb(7 11 22 / 0.9) 100%
  );
}
.tp-flag {
  position: absolute;
  top: 16px;
  inset-inline-start: 16px;
  padding: 6px 12px;
  border: 1px solid color-mix(in srgb, var(--gold) 65%, transparent);
  border-radius: 999px;
  background: linear-gradient(135deg, var(--gold2), var(--goldd));
  color: #14110a;
  font-size: 10.5px;
  font-weight: 800;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  box-shadow: 0 8px 20px -10px rgb(0 0 0 / 0.6);
}
.tp-caption {
  position: absolute;
  z-index: 2;
  inset-inline: 22px;
  bottom: 20px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.tp-role {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--gold2);
}
.tp-role::before {
  content: '';
  width: 16px;
  height: 2px;
  border-radius: 2px;
  background: var(--gold2);
}
[lang='ar'] .tp-role {
  letter-spacing: 0.03em;
  font-size: 12px;
}
.tp-name {
  margin: 0;
  font-family: var(--font-display);
  font-size: clamp(1.35rem, 1.6vw, 1.6rem);
  font-weight: 700;
  line-height: 1.18;
  color: #fff;
  text-shadow: 0 6px 22px rgb(0 0 0 / 0.45);
}

/* Body */
.tp-body {
  display: flex;
  flex: 1;
  flex-direction: column;
  justify-content: center;
  padding: 24px 24px 26px;
}
.tp-accent {
  display: block;
  width: 40px;
  height: 2px;
  margin-bottom: 16px;
  border-radius: 2px;
  background: linear-gradient(90deg, var(--gold2), var(--goldd));
}
.tp-bio {
  margin: 0;
  color: var(--mut);
  font-size: 14.5px;
  line-height: 1.8;
}

/* Featured card */
.is-featured {
  flex-direction: row;
}
.is-featured .tp-media {
  width: 32%;
  aspect-ratio: 1 / 1;
}
.is-featured .tp-media img {
  object-position: center;
  transform: none;
}
.is-featured:hover .tp-media img {
  transform: none;
  filter: saturate(1.05);
}
.is-featured .tp-name {
  font-size: clamp(1.5rem, 2.2vw, 2rem);
}
.is-featured .tp-caption {
  inset-inline: 26px;
  bottom: 24px;
}
.is-featured .tp-role {
  font-size: 12px;
}
.is-featured .tp-body {
  padding: clamp(24px, 2.6vw, 34px);
}
.is-featured .tp-accent {
  width: 48px;
  margin-bottom: 16px;
}
.is-featured .tp-bio {
  max-width: 56ch;
  font-size: clamp(14.5px, 1vw, 16px);
  line-height: 1.7;
}

@media (max-width: 900px) {
  .is-featured {
    flex-direction: column;
  }
  .is-featured .tp-media {
    width: 100%;
    aspect-ratio: 1 / 1;
  }
  .is-featured .tp-caption {
    inset-inline: 22px;
    bottom: 20px;
  }
  .is-featured .tp-name {
    font-size: clamp(1.5rem, 4vw, 1.9rem);
  }
}
</style>
