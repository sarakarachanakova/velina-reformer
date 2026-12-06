<script setup>
import { computed, nextTick, onBeforeUnmount, ref, watch } from 'vue'
import DefaultLayout from '../layouts/DefaultLayout.vue'
import { parisEvent as event } from '../content/parisEvent'

// Every chapter photo in page order — the lightbox steps through this list.
const allPhotos = computed(() => event.chapters.flatMap((chapter) => chapter.photos))

const activeIndex = ref(-1)
const lightbox = ref(null)
const activePhoto = computed(() => allPhotos.value[activeIndex.value] || null)

async function openPhoto(photo) {
  activeIndex.value = allPhotos.value.indexOf(photo)
  await nextTick()
  lightbox.value?.focus()
}

function closePhoto() {
  activeIndex.value = -1
}

function step(direction) {
  const count = allPhotos.value.length
  activeIndex.value = (activeIndex.value + direction + count) % count
}

// Lock page scroll behind the open lightbox.
watch(activePhoto, (photo) => {
  document.body.style.overflow = photo ? 'hidden' : ''
})
onBeforeUnmount(() => {
  document.body.style.overflow = ''
})

// Basic swipe left/right on phones.
let touchStartX = null
function onTouchStart(e) {
  touchStartX = e.changedTouches[0].clientX
}
function onTouchEnd(e) {
  if (touchStartX === null) return
  const dx = e.changedTouches[0].clientX - touchStartX
  if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1)
  touchStartX = null
}
</script>

<template>
  <DefaultLayout>
    <!-- Hero -->
    <section class="paris-hero">
      <picture class="paris-hero__media">
        <source media="(max-width: 768px)" :srcset="event.hero.mobileUrl" />
        <img :src="event.hero.url" :alt="event.hero.alt" fetchpriority="high" />
      </picture>
      <div class="paris-hero__overlay"></div>
      <div class="container paris-hero__content px-5">
        <span class="paris-eyebrow paris-eyebrow--light" v-reveal>{{ event.eyebrow }}</span>
        <h1 v-reveal="100">{{ event.title }}</h1>
        <p class="paris-hero__lead" v-reveal="200">{{ event.lead }}</p>
      </div>
      <a href="#intro" class="paris-hero__scroll" aria-label="Скролај до приказната">
        <span></span>
      </a>
    </section>

    <!-- Intro + stats -->
    <section id="intro" class="section container paris-intro px-5">
      <p class="paris-intro__text" v-reveal>{{ event.intro }}</p>
      <ul class="paris-stats">
        <li v-for="(stat, index) in event.stats" :key="stat.label" v-reveal="index * 120">
          <span class="paris-stats__value">{{ stat.value }}</span>
          <span class="paris-stats__label">{{ stat.label }}</span>
        </li>
      </ul>
      <nav class="paris-toc" aria-label="Поглавја" v-reveal="200">
        <a v-for="chapter in event.chapters" :key="chapter.id" :href="`#${chapter.id}`">
          <span>{{ chapter.number }}</span>{{ chapter.title }}
        </a>
      </nav>
    </section>

    <!-- Chapters -->
    <section
      v-for="(chapter, chapterIndex) in event.chapters"
      :id="chapter.id"
      :key="chapter.id"
      class="section container paris-chapter px-5"
      :class="{ 'paris-chapter--alt': chapterIndex % 2 === 1 }"
    >
      <header class="paris-chapter__header" v-reveal>
        <span class="paris-chapter__number" aria-hidden="true">{{ chapter.number }}</span>
        <div>
          <span class="paris-eyebrow">{{ chapter.date }}</span>
          <h2>{{ chapter.title }}</h2>
          <div class="accent-rule"></div>
          <p>{{ chapter.text }}</p>
        </div>
      </header>

      <div class="paris-mosaic">
        <button
          v-for="(photo, photoIndex) in chapter.photos"
          :key="photo.url"
          type="button"
          class="paris-mosaic__item photo-frame"
          :class="`paris-mosaic__item--${photo.size}`"
          :aria-label="`Отвори ја фотографијата: ${photo.alt}`"
          v-reveal="(photoIndex % 3) * 90"
          @click="openPhoto(photo)"
        >
          <img
            :src="photo.url"
            :alt="photo.alt"
            :style="photo.focus ? { objectPosition: photo.focus } : null"
            loading="lazy"
            decoding="async"
          />
          <span class="paris-mosaic__caption">{{ photo.alt }}</span>
        </button>
      </div>
    </section>

    <!-- Finale -->
    <section class="paris-finale">
      <img class="paris-finale__bg" :src="event.finale.url" :alt="event.finale.alt" loading="lazy" />
      <div class="paris-finale__overlay"></div>
      <div class="container paris-finale__content px-5" v-reveal>
        <span class="paris-eyebrow paris-eyebrow--light">Merci, Paris</span>
        <h2>{{ event.finale.title }}</h2>
        <p>{{ event.finale.text }}</p>
        <div class="paris-finale__actions">
          <router-link to="/contact" class="btn">Контактирајте нè</router-link>
          <router-link to="/events" class="btn btn-ghost">Сите настани</router-link>
        </div>
      </div>
    </section>
    <!-- Lightbox: kept inside DefaultLayout so this view has a single root
         element — App.vue's <transition mode="out-in"> can't finish leaving a
         multi-root view, which left the next page blank. -->
    <Teleport to="body">
      <div
        v-if="activePhoto"
        ref="lightbox"
        class="paris-lightbox"
        role="dialog"
        aria-modal="true"
        :aria-label="activePhoto.alt"
        tabindex="-1"
        @click.self="closePhoto"
        @keydown.esc="closePhoto"
        @keydown.left.prevent="step(-1)"
        @keydown.right.prevent="step(1)"
        @touchstart.passive="onTouchStart"
        @touchend="onTouchEnd"
      >
        <button type="button" class="paris-lightbox__close" aria-label="Затвори" @click="closePhoto">×</button>
        <button type="button" class="paris-lightbox__nav paris-lightbox__nav--prev" aria-label="Претходна" @click="step(-1)">‹</button>
        <figure class="paris-lightbox__figure">
          <img :key="activePhoto.url" :src="activePhoto.url" :alt="activePhoto.alt" />
          <figcaption>
            <span>{{ activePhoto.alt }}</span>
            <span class="paris-lightbox__count">{{ activeIndex + 1 }} / {{ allPhotos.length }}</span>
          </figcaption>
        </figure>
        <button type="button" class="paris-lightbox__nav paris-lightbox__nav--next" aria-label="Следна" @click="step(1)">›</button>
      </div>
    </Teleport>
  </DefaultLayout>
</template>

<style scoped>
/* ---------- shared ---------- */
.paris-eyebrow {
  display: inline-block;
  font-size: 0.78rem;
  font-weight: 500;
  letter-spacing: 0.22em;
  text-transform: uppercase;
  color: var(--color-primary);
}

.paris-eyebrow--light {
  color: var(--color-accent);
}

/* ---------- hero ---------- */
.paris-hero {
  position: relative;
  min-height: 88vh;
  min-height: 88dvh;
  display: flex;
  align-items: flex-end;
  overflow: hidden;
  color: #fff;
  background: #2b332c;
}

.paris-hero__media img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  /* The class is in the lower part of the photo — keep it in frame on wide screens. */
  object-position: center 66%;
  transform-origin: center 66%;
  animation: paris-ken-burns 18s ease-out both;
}

.paris-hero__overlay {
  position: absolute;
  inset: 0;
  background:
    linear-gradient(90deg, rgba(20, 25, 20, 0.55) 0%, rgba(20, 25, 20, 0.15) 55%, transparent 100%),
    linear-gradient(180deg, transparent 40%, rgba(20, 25, 20, 0.55) 100%);
}

.paris-hero__content {
  text-shadow: 0 2px 18px rgba(0, 0, 0, 0.35);
}

.paris-hero__content {
  position: relative;
  width: 100%;
  padding-bottom: clamp(4.5rem, 10vh, 7rem);
}

.paris-hero h1 {
  color: #fff;
  font-size: clamp(3rem, 9vw, 6.5rem);
  font-weight: 400;
  line-height: 1;
  margin: 0.6rem 0 1rem;
}

.paris-hero__lead {
  color: rgba(255, 255, 255, 0.9);
  font-size: clamp(1.05rem, 2vw, 1.35rem);
  max-width: 36rem;
}

.paris-hero__scroll {
  position: absolute;
  left: 50%;
  bottom: 1.5rem;
  width: 26px;
  height: 42px;
  margin-left: -13px;
  border: 1.5px solid rgba(255, 255, 255, 0.75);
  border-radius: 14px;
}

.paris-hero__scroll span {
  position: absolute;
  top: 8px;
  left: 50%;
  width: 4px;
  height: 8px;
  margin-left: -2px;
  border-radius: 2px;
  background: #fff;
  animation: paris-scroll-hint 1.8s ease-in-out infinite;
}

@keyframes paris-ken-burns {
  from {
    transform: scale(1.12);
  }
  to {
    transform: scale(1);
  }
}

@keyframes paris-scroll-hint {
  0% {
    opacity: 0;
    transform: translateY(0);
  }
  40% {
    opacity: 1;
  }
  100% {
    opacity: 0;
    transform: translateY(14px);
  }
}

/* ---------- intro ---------- */
.paris-intro {
  text-align: center;
}

.paris-intro__text {
  max-width: 46rem;
  margin: 0 auto;
  font-family: var(--font-heading);
  font-size: clamp(1.35rem, 2.6vw, 1.9rem);
  line-height: 1.45;
  color: var(--color-text);
}

.paris-stats {
  list-style: none;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--space-sm);
  max-width: 48rem;
  margin: var(--space-lg) auto 0;
}

.paris-stats li {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.25rem;
}

.paris-stats__value {
  font-family: var(--font-heading);
  font-size: clamp(3rem, 7vw, 4.5rem);
  line-height: 1;
  color: var(--color-accent-dark);
}

.paris-stats__label {
  font-size: 0.85rem;
  letter-spacing: 0.04em;
  color: var(--color-text-muted);
}

.paris-toc {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.6rem;
  margin-top: var(--space-lg);
}

.paris-toc a {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 1.1rem;
  border: 1px solid var(--color-border);
  border-radius: 999px;
  background: var(--color-surface);
  font-size: 0.85rem;
  transition: border-color 0.2s ease, background-color 0.2s ease;
}

.paris-toc a:hover {
  border-color: var(--color-accent-dark);
  background: var(--color-accent-tint);
}

.paris-toc a span {
  font-family: var(--font-heading);
  font-size: 1rem;
  color: var(--color-accent-dark);
}

/* ---------- chapters ---------- */
.paris-chapter__header {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: clamp(1rem, 3vw, 2.5rem);
  align-items: start;
  max-width: 52rem;
  margin-bottom: var(--space-md);
}

.paris-chapter--alt .paris-chapter__header {
  margin-left: auto;
}

.paris-chapter__number {
  font-family: var(--font-heading);
  font-size: clamp(4rem, 10vw, 7.5rem);
  line-height: 0.85;
  color: transparent;
  -webkit-text-stroke: 1.5px var(--color-accent-dark);
}

.paris-chapter__header h2 {
  margin-top: 0.35rem;
}

.paris-chapter__header p {
  margin-top: var(--space-sm);
}

/* 12-column mosaic. Row height is fixed, tiles span columns/rows by size
   (see the size notes in src/content/parisEvent.js). */
.paris-mosaic {
  --row: clamp(56px, 7vw, 88px);
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  grid-auto-rows: var(--row);
  grid-auto-flow: dense;
  gap: clamp(0.6rem, 1.4vw, 1rem);
}

.paris-mosaic__item {
  position: relative;
  display: block;
  width: 100%;
  height: 100%;
  border: 0;
  padding: 0;
  cursor: zoom-in;
}

.paris-mosaic__item img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.paris-mosaic__item--feature {
  grid-column: span 12;
  grid-row: span 6;
}

.paris-mosaic__item--wide {
  grid-column: span 6;
  grid-row: span 4;
}

.paris-mosaic__item--tall {
  grid-column: span 3;
  grid-row: span 4;
}

.paris-mosaic__item--third {
  grid-column: span 4;
  grid-row: span 3;
}

.paris-mosaic__caption {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  padding: 2rem 1rem 0.85rem;
  background: linear-gradient(180deg, transparent, rgba(20, 25, 20, 0.65));
  color: #fff;
  font-size: 0.82rem;
  text-align: left;
  opacity: 0;
  transform: translateY(8px);
  transition: opacity 0.3s ease, transform 0.3s ease;
}

.paris-mosaic__item:hover .paris-mosaic__caption,
.paris-mosaic__item:focus-visible .paris-mosaic__caption {
  opacity: 1;
  transform: translateY(0);
}

/* ---------- finale ---------- */
.paris-finale {
  position: relative;
  display: flex;
  align-items: center;
  min-height: 80vh;
  min-height: 80dvh;
  margin-top: var(--space-lg);
  overflow: hidden;
  color: #fff;
  text-align: center;
  background: #2b332c;
}

.paris-finale__bg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.paris-finale__overlay {
  position: absolute;
  inset: 0;
  background: rgba(20, 25, 20, 0.55);
}

.paris-finale__content {
  position: relative;
  width: 100%;
  max-width: 46rem;
}

.paris-finale h2 {
  color: #fff;
  font-size: clamp(2rem, 5vw, 3.4rem);
  margin: 0.8rem 0 1rem;
}

.paris-finale p {
  color: rgba(255, 255, 255, 0.88);
  font-size: 1.05rem;
}

.paris-finale__actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.75rem;
  margin-top: var(--space-md);
}

.btn-ghost {
  background: transparent;
  border-color: rgba(255, 255, 255, 0.8);
  color: #fff;
}

.btn-ghost:hover {
  background: #fff;
  border-color: #fff;
  color: var(--color-text);
}

/* ---------- lightbox ---------- */
.paris-lightbox {
  position: fixed;
  z-index: 1000;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  padding: var(--space-md) var(--space-sm);
  background: rgba(20, 25, 20, 0.92);
  outline: none;
  animation: paris-fade-in 0.25s ease both;
}

.paris-lightbox__figure {
  display: flex;
  flex-direction: column;
  align-items: center;
  max-width: min(100%, 1200px);
  margin: 0;
}

.paris-lightbox__figure img {
  max-width: 100%;
  max-height: calc(100vh - 7rem);
  max-height: calc(100dvh - 7rem);
  object-fit: contain;
  border-radius: var(--radius);
  animation: paris-pop-in 0.3s cubic-bezier(0.22, 1, 0.36, 1) both;
}

.paris-lightbox__figure figcaption {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  width: 100%;
  margin-top: 0.75rem;
  color: rgba(255, 255, 255, 0.85);
  font-size: 0.85rem;
}

.paris-lightbox__count {
  flex-shrink: 0;
  color: rgba(255, 255, 255, 0.6);
}

.paris-lightbox__close,
.paris-lightbox__nav {
  flex-shrink: 0;
  width: 2.75rem;
  height: 2.75rem;
  border: 1px solid rgba(255, 255, 255, 0.6);
  border-radius: 50%;
  background: transparent;
  color: #fff;
  font-size: 1.9rem;
  font-weight: 300;
  line-height: 1;
  transition: background-color 0.2s ease;
}

.paris-lightbox__close:hover,
.paris-lightbox__nav:hover {
  background: rgba(255, 255, 255, 0.15);
}

.paris-lightbox__close {
  position: absolute;
  top: var(--space-sm);
  right: var(--space-sm);
  z-index: 1;
}

@keyframes paris-fade-in {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

@keyframes paris-pop-in {
  from {
    opacity: 0;
    transform: scale(0.97);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}

/* ---------- phones ---------- */
@media (max-width: 768px) {
  .paris-hero {
    min-height: 80vh;
    min-height: 80dvh;
  }

  .paris-hero__media img {
    object-position: center;
  }

  .paris-stats {
    margin-top: var(--space-md);
  }

  .paris-chapter__header {
    grid-template-columns: 1fr;
    gap: 0.25rem;
  }

  .paris-mosaic {
    --row: 64px;
  }

  .paris-mosaic__item--feature,
  .paris-mosaic__item--wide,
  .paris-mosaic__item--third {
    grid-column: span 12;
    grid-row: span 4;
  }

  .paris-mosaic__item--tall {
    grid-column: span 6;
    grid-row: span 5;
  }

  /* No hover on touch — captions live in the lightbox instead. */
  .paris-mosaic__caption {
    display: none;
  }

  /* Arrows overlay the photo instead of squeezing it. */
  .paris-lightbox__nav {
    position: absolute;
    bottom: var(--space-sm);
    z-index: 1;
  }

  .paris-lightbox__nav--prev {
    left: var(--space-sm);
  }

  .paris-lightbox__nav--next {
    right: var(--space-sm);
  }

  .paris-lightbox__figure figcaption {
    padding: 0 3.5rem;
    flex-direction: column;
    align-items: center;
    text-align: center;
    gap: 0.25rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .paris-hero__media img,
  .paris-hero__scroll span,
  .paris-lightbox,
  .paris-lightbox__figure img {
    animation: none;
  }

  .paris-mosaic__caption {
    transition: none;
  }
}
</style>
