/**
 * v-reveal — animates an element into view when it enters the viewport.
 *
 * Usage:
 *   <div v-reveal>...</div>
 *   <div v-reveal="150">...</div>          // 150ms delay
 *   <div v-reveal.left>...</div>           // slide from the left
 *   <div v-reveal.right>...</div>
 *   <div v-reveal.zoom>...</div>
 *
 * State lives in data attributes (not classes) so Vue :class updates never wipe
 * it. Once the entrance finishes the state becomes "done", which releases
 * `transition` back to the element so its own hover effects work.
 */
const handles = new WeakMap()
const DURATION = 800

const show = (el, state) => {
  el.dataset.reveal = state
  el.dataset.shown = ''
}

export default {
  mounted(el, binding) {
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (reduced || typeof IntersectionObserver === 'undefined') {
      show(el, 'done')
      return
    }

    const delay = Number(binding.value) || 0
    el.style.setProperty('--reveal-delay', `${delay}ms`)
    el.dataset.reveal = 'hidden'
    if (binding.modifiers.left) el.dataset.revealFrom = 'left'
    if (binding.modifiers.right) el.dataset.revealFrom = 'right'
    if (binding.modifiers.zoom) el.dataset.revealFrom = 'zoom'

    const handle = { timer: 0 }
    handle.observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return
        handle.observer.disconnect()
        show(el, 'in')
        handle.timer = setTimeout(() => show(el, 'done'), delay + DURATION)
      },
      // A low threshold so very tall blocks on small screens still trigger
      { threshold: 0.01, rootMargin: '0px 0px -48px 0px' },
    )
    handle.observer.observe(el)
    handles.set(el, handle)
  },

  unmounted(el) {
    const handle = handles.get(el)
    if (!handle) return
    handle.observer.disconnect()
    clearTimeout(handle.timer)
    handles.delete(el)
  },
}
