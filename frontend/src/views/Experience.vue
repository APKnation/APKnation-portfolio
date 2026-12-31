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
          <div class="mt-5 space-y-4 relative timeline">
            <div
              v-for="(job, index) in experiences"
              :key="job.id"
              v-reveal="index * 90"
              class="ui-card ui-card--hover timeline-item"
            >
              <div class="flex flex-col gap-3">
                <div class="flex-1">
                  <h4 class="font-display text-xl font-semibold text-content">{{ job.position }}</h4>
                  <div class="flex items-center gap-3 mt-3">
                    <div class="w-9 h-9 rounded-full bg-primary-500 flex items-center justify-center flex-shrink-0">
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
                  <span class="w-1.5 h-1.5 bg-primary-500 mt-2 flex-shrink-0"></span>
                  {{ achievement }}
                </li>
              </ul>
            </div>
          </div>
        </div>

        <!-- Academic background -->
        <div>
          <h3 class="h3-title text-center">Education</h3>
          <div class="mt-5 space-y-4 relative timeline">
            <div
              v-for="(edu, index) in education"
              :key="edu.id"
              v-reveal="index * 90"
              class="ui-card ui-card--hover timeline-item"
            >
              <div class="flex flex-col gap-3">
                <div class="flex-1">
                  <span class="inline-block mb-3 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider bg-accent-600 text-white">
                    {{ educationTypeLabel(edu.educationType) }}
                  </span>
                  <h4 class="font-display text-xl font-semibold text-content">{{ edu.degree }}</h4>
                  <div class="flex items-center gap-3 mt-3">
                    <div class="w-9 h-9 rounded-full bg-accent-600 flex items-center justify-center flex-shrink-0">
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
</script>

<style scoped>
/* Dot on the timeline beside each card */
@media (min-width: 641px) {
  .timeline-item > div:first-child::before {
    content: '';
    position: absolute;
    left: -18px;
    top: 30px;
    width: 12px;
    height: 12px;
    border-radius: 999px;
    border: 2px solid var(--color-primary);
    background: var(--color-surface);
    transition: scale 0.3s ease, background-color 0.3s ease;
  }
  .timeline-item:hover > div:first-child::before {
    scale: 1.35;
    background: var(--color-primary);
  }
}
.timeline::before {
  content: '';
  position: absolute;
  left: -12px;
  top: 0;
  bottom: 0;
  width: 2px;
  background: linear-gradient(to bottom, transparent, var(--color-primary), transparent);
}
@media (max-width: 640px) {
  .timeline::before { display: none; }
}
</style>
