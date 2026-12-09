<script setup>
defineProps({ member: { type: Object, required: true } })
</script>

<template>
  <article class="mb">
    <div class="mi">
      <div class="pt">
        <img v-if="member.photo" :src="member.photo" :alt="member.name" loading="lazy" />
        <div v-else class="pt-fallback" aria-hidden="true" />
        <div class="socials" />
      </div>
      <div class="meta">
        <h3>{{ member.name }}</h3>
        <span>{{ member.role }}</span>
      </div>
    </div>
  </article>
</template>

<style scoped>
.mb {
  position: relative;
  height: 100%;
  padding: 1px;
  border-radius: 22px;
  background: linear-gradient(160deg, var(--gold2), rgb(217 176 74 / 0.15) 40%, var(--goldd));
  transition:
    transform 0.5s,
    box-shadow 0.5s;
}
.mb:hover {
  transform: translateY(-10px);
  box-shadow: 0 40px 60px -30px rgb(217 176 74 / 0.55);
}
.mi {
  display: flex;
  height: 100%;
  flex-direction: column;
  overflow: hidden;
  border-radius: 21px;
  background: linear-gradient(180deg, var(--blk2), var(--blk3));
}
.pt {
  position: relative;
  flex: none;
  aspect-ratio: 4 / 4.6;
  overflow: hidden;
  background: radial-gradient(circle at 50% 30%, var(--tint), var(--blk3) 75%);
}
.pt img,
.pt-fallback {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.pt img {
  filter: grayscale(0.35) contrast(1.05);
  transition:
    transform 0.8s,
    filter 0.6s;
}
.mb:hover .pt img {
  transform: scale(1.05);
  filter: none;
}
.pt::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, transparent 55%, var(--blk3));
}
.pt::before {
  content: '';
  position: absolute;
  z-index: 2;
  top: 0;
  bottom: 0;
  left: -60%;
  width: 40%;
  background: linear-gradient(100deg, transparent, rgb(255 255 255 / 0.2), transparent);
  transform: skewX(-18deg);
  transition: left 0.9s;
}
.mb:hover .pt::before {
  left: 130%;
}
.socials {
  display: none;
}
.meta {
  position: relative;
  display: flex;
  flex: 1;
  flex-direction: column;
  justify-content: flex-start;
  padding: 26px 20px 28px;
  text-align: center;
}
.meta::before {
  content: '';
  position: absolute;
  top: -6px;
  left: 50%;
  width: 11px;
  height: 11px;
  margin-left: -5px;
  background: var(--gold);
  box-shadow: 0 0 0 4px var(--blk3);
  transform: rotate(45deg);
}
h3 {
  margin-bottom: 6px;
  font-size: 22px;
  line-height: 1.25;
  min-height: 2.5em;
  color: #fff;
}
.meta span {
  display: block;
  font-size: 12px;
  font-weight: 500;
  line-height: 1.45;
  min-height: 2.9em;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--gold2);
}
[lang='ar'] .meta span {
  letter-spacing: 0.03em;
  font-size: 13px;
}
</style>
