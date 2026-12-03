<template>
  <Teleport to="body">
    <transition name="modal">
      <div v-if="project" class="modal-root" @click.self="$emit('close')" @keydown="onKeydown">
        <div ref="panel" class="modal-panel" role="dialog" aria-modal="true" :aria-label="project.title">
          <button ref="closeButton" type="button" class="modal-close" aria-label="Close" @click="$emit('close')">
            <X class="w-5 h-5" />
          </button>

          <img v-if="project.image" :src="project.image" :alt="project.title" class="modal-img" />

          <div class="p-5 sm:p-8">
            <p class="eyebrow">{{ categoryLabels(project.category).join(' · ') }}</p>
            <h3 class="h3-title mt-2">{{ project.title }}</h3>
            <p class="mt-4 text-base text-muted">{{ project.description }}</p>

            <div class="flex flex-wrap gap-2 mt-5">
              <span v-for="tech in project.technologies" :key="tech" class="ui-tag !text-xs">{{ tech }}</span>
            </div>

            <div v-if="project.demoUrl || project.githubUrl" class="flex flex-col sm:flex-row gap-3 mt-6">
              <a v-if="project.demoUrl" :href="project.demoUrl" class="ui-btn ui-btn--accent" target="_blank" rel="noopener noreferrer">
                <ExternalLink class="w-4 h-4" /> Live demo
              </a>
              <a v-if="project.githubUrl" :href="project.githubUrl" class="ui-btn" target="_blank" rel="noopener noreferrer">
                <Github class="w-4 h-4" /> View source
              </a>
            </div>
          </div>
        </div>
      </div>
    </transition>
  </Teleport>
</template>

<script setup>
import { nextTick, onUnmounted, ref, watch } from 'vue'
import { ExternalLink, Github, X } from 'lucide-vue-next'
import { categoryLabels } from '@/utils/categories'

const props = defineProps({
  project: { type: Object, default: null },
})
const emit = defineEmits(['close'])

const panel = ref(null)
const closeButton = ref(null)
let previousFocus = null

const release = () => {
  document.documentElement.style.overflow = ''
  previousFocus?.focus?.({ preventScroll: true })
  previousFocus = null
}

watch(
  () => props.project,
  async (project) => {
    if (!project) return release()
    previousFocus = document.activeElement
    document.documentElement.style.overflow = 'hidden'
    await nextTick()
    closeButton.value?.focus()
  },
)

const onKeydown = (event) => {
  if (event.key === 'Escape') return emit('close')
  if (event.key !== 'Tab') return
  // Keep keyboard focus inside the dialog
  const items = panel.value.querySelectorAll('a[href], button')
  const first = items[0]
  const last = items[items.length - 1]
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault()
    last.focus()
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault()
    first.focus()
  }
}

onUnmounted(() => {
  if (props.project) release()
})
</script>

<style scoped>
.modal-root {
  position: fixed;
  inset: 0;
  z-index: 2147483647;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  background: rgba(5, 10, 25, 0.75);
  backdrop-filter: blur(6px);
}
.modal-panel {
  position: relative;
  width: 100%;
  max-width: 760px;
  max-height: 92vh;
  max-height: 92dvh;
  overflow-y: auto;
  overscroll-behavior: contain;
  background: var(--color-surface);
  color: var(--color-text);
  border-radius: 12px 12px 0 0;
}
.modal-img {
  width: 100%;
  max-height: 46vh;
  object-fit: cover;
  object-position: top center;
}
.modal-close {
  position: sticky;
  top: 12px;
  z-index: 2;
  float: right;
  margin: 12px 12px -56px 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  border-radius: 999px;
  background: #000;
  color: #fff;
  transition: rotate 0.3s ease, background-color 0.2s;
}
.modal-close:hover { rotate: 90deg; background: #2760e6; }

@media (min-width: 640px) {
  .modal-root { align-items: center; padding: 24px; }
  .modal-panel { border-radius: var(--radius-card); }
}

.modal-enter-active,
.modal-leave-active { transition: opacity 0.3s ease; }
.modal-enter-active .modal-panel,
.modal-leave-active .modal-panel { transition: translate 0.45s cubic-bezier(0.77, 0, 0.175, 1), scale 0.45s cubic-bezier(0.77, 0, 0.175, 1); }
.modal-enter-from,
.modal-leave-to { opacity: 0; }
.modal-enter-from .modal-panel,
.modal-leave-to .modal-panel { translate: 0 48px; scale: 0.96; }
</style>
