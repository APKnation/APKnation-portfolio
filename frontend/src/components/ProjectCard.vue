<template>
  <article
    ref="card"
    class="pcard"
    @pointermove="tilt"
    @pointerleave="resetTilt"
  >
    <img
      v-if="project.image"
      :src="project.image"
      :alt="project.title"
      class="pcard-img"
      loading="lazy"
      decoding="async"
    />
    <div v-else class="pcard-img brand-block flex items-center justify-center" aria-hidden="true">
      <span class="font-display text-5xl font-bold tracking-widest">{{ initials }}</span>
    </div>

    <div class="pcard-shade" aria-hidden="true"></div>
    <div class="pcard-frame" aria-hidden="true"></div>

    <!-- Covers the whole card: click / tap / Enter opens the details -->
    <button
      type="button"
      class="pcard-hit"
      :aria-label="`View details of ${project.title}`"
      @click="$emit('open', project)"
    ></button>

    <!-- Name and technologies stay readable before hovering -->
    <div class="pcard-caption" aria-hidden="true">
      <span class="pcard-caption-title">{{ project.title }}</span>
      <span class="pcard-caption-meta">{{ allMeta }}</span>
    </div>

    <span v-if="project.featured" class="pcard-badge">
      <Star class="w-3 h-3" aria-hidden="true" /> Featured
    </span>

    <div class="pcard-body">
      <span class="pcard-item pcard-icon" aria-hidden="true">
        <Plus class="w-6 h-6" />
      </span>
      <h3 class="pcard-item pcard-title">{{ project.title }}</h3>
      <p class="pcard-item pcard-meta">
        {{ meta }}
      </p>
      <div v-if="project.demoUrl || project.githubUrl" class="pcard-item pcard-actions">
        <a
          v-if="project.demoUrl"
          :href="project.demoUrl"
          class="pcard-link"
          target="_blank"
          rel="noopener noreferrer"
          :aria-label="`Open live demo of ${project.title}`"
        >
          <ExternalLink class="w-4 h-4" aria-hidden="true" /> Live
        </a>
        <a
          v-if="project.githubUrl"
          :href="project.githubUrl"
          class="pcard-link"
          target="_blank"
          rel="noopener noreferrer"
          :aria-label="`View source code of ${project.title}`"
        >
          <Github class="w-4 h-4" aria-hidden="true" /> Code
        </a>
      </div>
    </div>
  </article>
</template>

<script setup>
import { computed, ref } from 'vue'
import { ExternalLink, Github, Plus, Star } from 'lucide-vue-next'
import { categoryLabels } from '@/utils/categories'

const props = defineProps({
  project: { type: Object, required: true },
})
defineEmits(['open'])

const meta = computed(() =>
  [
    categoryLabels(props.project.category).slice(0, 3).join(', '),
    ...(props.project.technologies || []).slice(0, 2),
  ]
    .filter(Boolean)
    .join(' · '),
)

/* The caption lists every language / technology, wrapping to a second line */
const allMeta = computed(() =>
  [categoryLabels(props.project.category).join(', '), ...(props.project.technologies || [])]
    .filter(Boolean)
    .join(' · '),
)

const initials = computed(() => props.project.title?.slice(0, 2).toUpperCase())
const card = ref(null)

const canTilt = () =>
  window.matchMedia?.('(hover: hover) and (prefers-reduced-motion: no-preference)').matches

const tilt = (event) => {
  if (event.pointerType !== 'mouse' || !canTilt()) return
  const rect = card.value.getBoundingClientRect()
  const x = (event.clientX - rect.left) / rect.width - 0.5
  const y = (event.clientY - rect.top) / rect.height - 0.5
  card.value.style.setProperty('--rx', `${(-y * 7).toFixed(2)}deg`)
  card.value.style.setProperty('--ry', `${(x * 7).toFixed(2)}deg`)
  // The image drifts against the cursor for a sense of depth
  card.value.style.setProperty('--px', `${(-x * 14).toFixed(1)}px`)
  card.value.style.setProperty('--py', `${(-y * 14).toFixed(1)}px`)
}

const resetTilt = () => {
  for (const name of ['--rx', '--ry', '--px', '--py']) card.value.style.removeProperty(name)
}
</script>

<style scoped>
.pcard {
  --ease: cubic-bezier(0.77, 0, 0.175, 1);
  position: relative;
  isolation: isolate;
  overflow: hidden;
  aspect-ratio: 4 / 3;
  border-radius: var(--radius-card);
  background: #0b0d12;
  color: #fff;
  transform: perspective(900px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg));
  transition:
    transform 0.25s ease-out,
    box-shadow 0.5s var(--ease);
}

.pcard-img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: top center;
  transition:
    scale 0.8s var(--ease),
    translate 0.25s ease-out,
    filter 0.5s var(--ease);
}

.pcard-shade {
  position: absolute;
  inset: 0;
  background: linear-gradient(160deg, rgba(10, 18, 40, 0.86), rgba(29, 78, 196, 0.86));
  opacity: 0;
  transition: opacity 0.5s var(--ease);
}

.pcard-frame {
  position: absolute;
  inset: 12px;
  border: 1px solid rgba(255, 255, 255, 0.35);
  opacity: 0;
  scale: 1.08;
  transition:
    opacity 0.5s var(--ease),
    scale 0.6s var(--ease);
}

.pcard-hit {
  position: absolute;
  inset: 0;
  z-index: 1;
  cursor: pointer;
}
.pcard-hit:focus-visible {
  box-shadow: inset 0 0 0 3px #fff;
}

.pcard-badge {
  position: absolute;
  top: 12px;
  right: 12px;
  z-index: 2;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 4px 10px;
  border-radius: var(--radius);
  background: #55782a;
  font-size: 12px;
  font-weight: 500;
  pointer-events: none;
}

.pcard-body {
  position: absolute;
  inset: 0;
  z-index: 2;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 20px;
  text-align: center;
  pointer-events: none;
}

/* Each line slides up with its own duration, producing the stagger */
.pcard-item {
  opacity: 0;
  translate: 0 22px;
  transition:
    opacity 0.4s var(--ease),
    translate 0.4s var(--ease);
}
.pcard-title { transition-duration: 0.5s; font-size: 20px; font-weight: 600; }
.pcard-meta { transition-duration: 0.65s; font-size: 13px; opacity: 0; color: #dde8fe; }
.pcard-actions { transition-duration: 0.8s; display: flex; gap: 8px; margin-top: 4px; }

.pcard-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 52px;
  height: 52px;
  border: 1px solid rgba(255, 255, 255, 0.6);
  border-radius: 999px;
}

.pcard-link {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-height: 36px;
  padding: 6px 14px;
  border-radius: var(--radius);
  background: #fff;
  color: #000;
  font-size: 13px;
  font-weight: 500;
  pointer-events: none;
  transition:
    background-color 0.2s,
    color 0.2s;
}
.pcard-link:hover { background: #82b440; color: #000; }

/* ---------- Active state: hover or keyboard focus ---------- */
.pcard:focus-within .pcard-shade,
.pcard:hover .pcard-shade { opacity: 1; }
.pcard:focus-within .pcard-frame,
.pcard:hover .pcard-frame { opacity: 1; scale: 1; }
.pcard:focus-within .pcard-item,
.pcard:hover .pcard-item { opacity: 1; translate: 0 0; }
.pcard:focus-within .pcard-link,
.pcard:hover .pcard-link { pointer-events: auto; }
.pcard:focus-within .pcard-img,
.pcard:hover .pcard-img {
  scale: 1.12;
  translate: var(--px, 0) var(--py, 0);
  filter: blur(2px);
}
.pcard:hover { box-shadow: 0 22px 40px -18px rgba(10, 18, 40, 0.55); }
.pcard:hover .pcard-icon { rotate: 90deg; }
.pcard-icon { transition-property: opacity, translate, rotate; }

/* ---------- Caption panel (both themes) ---------- */
.pcard {
  border: 1px solid var(--color-border-strong);
}
.pcard-caption {
  position: absolute;
  inset: auto 0 0;
  display: flex;
  flex-direction: column;
  padding: 12px 16px;
  background: var(--color-surface);
  border-top: 2px solid #326ff8;
  pointer-events: none;
  transition: translate 0.45s var(--ease), opacity 0.45s var(--ease);
}
.pcard-caption-title {
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}
.pcard-caption-meta {
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  overflow: hidden;
  line-height: 1.6;
}
.pcard-caption-title { font-size: 16px; font-weight: 700; color: var(--color-text); }
.pcard-caption-meta { font-size: 13px; color: var(--color-brand-text); }
.pcard:hover .pcard-caption,
.pcard:focus-within .pcard-caption {
  translate: 0 100%;
  opacity: 0;
}

/* ---------- Dark theme: lift the card off the dark page ---------- */

.dark .pcard {
  background: #151821;
  border: 1px solid rgb(143 185 253 / 0.28);
  box-shadow: 0 14px 30px -18px rgb(0 0 0 / 0.9);
}
.dark .pcard:hover,
.dark .pcard:focus-within {
  border-color: #326ff8;
  box-shadow:
    0 0 0 1px #326ff8,
    0 18px 44px -14px rgb(50 111 248 / 0.6);
}
.dark .pcard-shade {
  background: linear-gradient(160deg, rgb(21 24 33 / 0.94), rgb(29 78 196 / 0.9));
}
.dark .pcard-caption { background: #151821; }

/* ---------- Touch screens: no hover, so the caption is always readable ---------- */
@media (hover: none) {
  /* Touch layout already shows the name and technologies */
  .pcard-caption { display: none; }
  .dark .pcard-shade,
  .pcard-shade {
    opacity: 1;
    background: linear-gradient(to top, rgba(5, 10, 25, 0.95) 25%, rgba(5, 10, 25, 0.15) 75%);
  }
  .pcard-body {
    align-items: flex-start;
    justify-content: flex-end;
    gap: 4px;
    padding: 16px;
    text-align: left;
  }
  .pcard-item { opacity: 1; translate: 0 0; }
  .pcard-icon { display: none; }
  .pcard-title { font-size: 18px; }
  .pcard-link { pointer-events: auto; }
}
</style>
