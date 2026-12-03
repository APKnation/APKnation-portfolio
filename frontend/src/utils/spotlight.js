/** Feeds the cursor position to hoverable cards (--mx / --my) for the glow effect. */
export function initSpotlight() {
  if (!window.matchMedia?.('(hover: hover) and (pointer: fine)').matches) return

  document.addEventListener(
    'pointermove',
    (event) => {
      const card = event.target.closest?.('.ui-card--hover')
      if (!card) return
      const rect = card.getBoundingClientRect()
      card.style.setProperty('--mx', `${event.clientX - rect.left}px`)
      card.style.setProperty('--my', `${event.clientY - rect.top}px`)
    },
    { passive: true },
  )
}
