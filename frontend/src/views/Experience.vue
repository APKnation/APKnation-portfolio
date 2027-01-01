<template>
  <section id="experience" class="ui-section section-elevated relative overflow-hidden">
    <div class="ui-container relative z-10">
      <div class="text-center max-w-3xl mx-auto">
        <h2 v-reveal="80" class="section-title">Experience & Education</h2>
      </div>

      <div class="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
        <!-- Professional journey -->
        <div>
          <h3 class="h3-title text-center">Work</h3>
          <div class="mt-5 space-y-4 timeline">
            <div
              v-for="({ item: job, ongoing, current }, index) in workItems"
              :key="job.id"
              v-reveal="index * 90"
              class="tl-row"
              :class="current ? 'is-current' : 'is-done'"
            >
              <span class="tl-node" aria-hidden="true"></span>
              <div class="ui-card ui-card--hover">
              <div class="flex flex-col gap-3">
                <div class="flex-1">
                  <span v-if="ongoing" class="tl-badge">In progress</span>
                  <h4 class="font-display text-xl font-semibold text-content">{{ job.position }}</h4>
                  <div class="flex items-center gap-3 mt-3">
                    <div class="w-9 h-9 rounded-full bg-primary-500 tl-icon flex items-center justify-center flex-shrink-0">
                      <Building class="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <p class="text-sm font-medium text-brand">{{ job.company }}</p>
                      <p class="text-xs text-muted">{{ job.location }}</p>
                    </div>
                  </div>
                </div>

                <div class="">
                  <p class="flex items-center gap-2 text-xs text-muted">
                    <Calendar class="w-3 h-3" />
                    {{ job.duration }}
                  </p>
                  <div class="flex flex-wrap gap-2 mt-3">
                    <span
                      v-for="tech in job.technologies"
                      :key="tech"
                      class="ui-tag !text-xs"
                    >{{ tech }}</span>
                  </div>
                </div>
              </div>

              <p class="text-sm text-content mt-4">{{ job.description }}</p>
              <ul class="mt-4 space-y-2">
                <li
                  v-for="achievement in job.achievements"
                  :key="achievement"
                  class="flex items-start gap-3 text-sm text-muted"
                >
                  <span class="w-1.5 h-1.5 bg-primary-500 tl-bullet mt-2 flex-shrink-0"></span>
                  {{ achievement }}
                </li>
              </ul>
              </div>
            </div>
          </div>
        </div>

        <!-- Academic background -->
        <div>
          <h3 class="h3-title text-center">Education</h3>
          <div class="mt-5 space-y-4 timeline">
            <div
              v-for="({ item: edu, current }, index) in educationItems"
              :key="edu.id"
              v-reveal="index * 90"
              class="tl-row"
              :class="current ? 'is-current' : 'is-done'"
            >
              <span class="tl-node" aria-hidden="true"></span>
              <div class="ui-card ui-card--hover">
              <div class="flex flex-col gap-3">
                <div class="flex-1">
                  <span class="inline-block mb-3 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider bg-accent-600 text-white tl-type">
                    {{ educationTypeLabel(edu.educationType) }}
                  </span>
                  <h4 class="font-display text-xl font-semibold text-content">{{ edu.degree }}</h4>
                  <div class="flex items-center gap-3 mt-3">
                    <div class="w-9 h-9 rounded-full bg-accent-600 tl-icon flex items-center justify-center flex-shrink-0">
                      <GraduationCap class="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <p class="text-sm font-medium text-brand">{{ edu.school }}</p>
                      <p class="text-xs text-muted">{{ edu.location }}</p>
                    </div>
                  </div>
                </div>

                <div class="flex flex-wrap items-center justify-between gap-2">
                  <p class="flex items-center gap-2 text-xs text-muted">
                    <Calendar class="w-3 h-3" />
                    {{ edu.duration }}
                  </p>
                  <p class="text-sm font-medium text-brand">{{ edu.status }}</p>
                </div>
              </div>

              <p class="text-sm text-content mt-4">{{ edu.description }}</p>
              <div v-if="edu.coursework?.length" class="mt-4">
                <p class="text-xs uppercase tracking-wider text-muted mb-2">Relevant coursework</p>
                <div class="grid grid-cols-2 gap-2">
                  <span
                    v-for="course in edu.coursework"
                    :key="course"
                    class="ui-tag !text-xs min-w-0 break-words"
                  >{{ course }}</span>
                </div>
              </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import { Building, Calendar, GraduationCap } from 'lucide-vue-next'
import { usePortfolioStore } from '@/stores/index'
import { educationTypeLabel } from '@/utils/education'

const portfolioStore = usePortfolioStore()
const experiences = computed(() => portfolioStore.experiences)
const education = computed(() => portfolioStore.education)

const ONGOING = /\b(present|current|currently|now|ongoing|on[\s-]?going|(on|in)[\s-]?progress)\b/i

// Ongoing entries are highlighted; if none is ongoing, the first (latest) one is.
const withState = (list, textOf) => {
  const flags = list.map((item) => ONGOING.test(textOf(item)))
  const anyOngoing = flags.includes(true)
  return list.map((item, i) => ({
    item,
    ongoing: flags[i],
    current: anyOngoing ? flags[i] : i === 0,
  }))
}

const workItems = computed(() => withState(experiences.value, (job) => job.duration || ''))
const educationItems = computed(() =>
  withState(education.value, (edu) => `${edu.status || ''} ${edu.duration || ''}`),
)
</script>

<style scoped>
/* Two-tone timeline: blue = where we are heading, faded green = completed */
.tl-row {
  position: relative;
  padding-left: 32px;
}

/* Line segment, one per entry, bridging the 16px gap to the next */
.tl-row::before {
  content: '';
  position: absolute;
  left: 8px;
  top: 0;
  bottom: -16px;
  width: 2px;
  background: color-mix(in srgb, var(--color-accent) 35%, transparent);
}
.tl-row:first-child::before { top: 34px; }
.tl-row:last-child::before { bottom: auto; height: 34px; }
.tl-row:only-child::before { display: none; }
.tl-row.is-current::before {
  left: 7px;
  width: 4px;
  background: var(--color-primary);
}

.tl-node {
  position: absolute;
  left: 3px;
  top: 28px;
  width: 12px;
  height: 12px;
  border-radius: 50%;
  border: 2px solid color-mix(in srgb, var(--color-accent) 55%, var(--color-surface));
  background: var(--color-surface);
  transition: scale 0.3s ease;
}
.tl-row:hover .tl-node { scale: 1.2; }
.is-current .tl-node {
  left: 0;
  top: 25px;
  width: 18px;
  height: 18px;
  border: 4px solid var(--color-surface);
  background: var(--color-primary);
  box-shadow: 0 0 0 2px var(--color-primary);
  animation: tl-pulse 2.4s ease-out infinite;
}
@keyframes tl-pulse {
  0% { box-shadow: 0 0 0 2px var(--color-primary), 0 0 0 2px color-mix(in srgb, var(--color-primary) 45%, transparent); }
  70%, 100% { box-shadow: 0 0 0 2px var(--color-primary), 0 0 0 11px transparent; }
}

/* Current: strong */
.is-current .ui-card {
  border: 2px solid var(--color-primary);
}
.is-current h4 {
  font-weight: 800;
}
.tl-badge {
  display: inline-block;
  margin-bottom: 12px;
  padding: 4px 12px;
  background: var(--color-primary);
  color: #fff;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

/* Completed: quiet, but still readable */
.is-done h4 {
  font-weight: 500;
  color: var(--color-muted);
}
.is-done p,
.is-done .text-brand {
  color: var(--color-muted);
}
.is-done .tl-icon,
.is-done .tl-type {
  background: color-mix(in srgb, var(--color-accent) 18%, transparent);
  color: var(--color-muted);
}
.is-done .tl-icon svg { color: var(--color-muted); }
.is-done .tl-bullet {
  background: color-mix(in srgb, var(--color-accent) 55%, transparent);
}

@media (prefers-reduced-motion: reduce) {
  .is-current .tl-node { animation: none; }
}
</style>
