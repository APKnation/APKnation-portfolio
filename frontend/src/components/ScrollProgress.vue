<template>
  <div class="fixed top-0 left-0 right-0 z-nav h-1 bg-transparent pointer-events-none">
    <div
      class="h-full origin-left bg-primary-500"
      :style="{ width: `${progress}%`, transition: 'width 120ms linear' }"
    ></div>
  </div>

  <transition name="top">
    <button v-if="progress > 12" type="button" class="to-top" aria-label="Back to top" @click="toTop">
      <ArrowUp class="w-5 h-5" />
    </button>
  </transition>
</template>

<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import { ArrowUp } from 'lucide-vue-next'

const progress = ref(0)
const toTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

const update = () => {
  const doc = document.documentElement
  const max = doc.scrollHeight - doc.clientHeight
  progress.value = max > 0 ? Math.min(100, (doc.scrollTop / max) * 100) : 0
}

onMounted(() => {
  update()
  window.addEventListener('scroll', update, { passive: true })
  window.addEventListener('resize', update)
})

onUnmounted(() => {
  window.removeEventListener('scroll', update)
  window.removeEventListener('resize', update)
})
</script>

<style scoped>
.to-top {
  position: fixed;
  right: 16px;
  bottom: calc(16px + env(safe-area-inset-bottom));
  z-index: 900;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  border-radius: 999px;
  background: #2760e6;
  color: #fff;
  transition: translate 0.3s ease, opacity 0.3s ease, background-color 0.2s;
}
.to-top:hover { translate: 0 -4px; background: #1d4ec4; }
.top-enter-from,
.top-leave-to { opacity: 0; translate: 0 24px; }
</style>
