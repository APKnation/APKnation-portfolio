<template>
  <section id="experience" class="py-6 sm:py-16 px-4 text-white dark:text-gray-100 relative z-10 section-navy">
    <div class="max-w-7xl mx-auto">
      <transition appear name="fade">
        <h2 v-reveal class="text-xl sm:text-2xl md:text-3xl font-bold text-center mb-3 sm:mb-4 md:mb-6 text-white dark:text-gray-100">
          Experience & Education
        </h2>
      </transition>

      <div class="space-y-4 sm:space-y-6">
        <!-- Professional Journey -->
        <div>
          <transition appear name="slide-up">
            <h3 v-reveal class="text-base sm:text-lg md:text-xl font-semibold mb-2 sm:mb-3 md:mb-4 text-center text-white">
              Professional Journey
            </h3>
          </transition>
          <p class="text-center text-gray-400 dark:text-gray-500 text-sm max-w-3xl mx-auto mb-6">
            My professional experience spans software development roles where I've contributed to building 
            scalable applications, leading development teams, and implementing industry best practices.
          </p>
          
          <div class="max-w-4xl mx-auto space-y-3 sm:space-y-4 relative timeline">
            <div
              v-for="(job, index) in experiences"
              :key="job.id"
              v-reveal="index * 90"
              class="experience-card group"
            >
              <div class="bg-gray-800/50 backdrop-blur-sm rounded-lg p-3 sm:p-4 border border-gray-700/50 
                         hover:border-primary-500/50 transition-all duration-500 transform 
                         hover:scale-105 hover:shadow-xl hover:shadow-primary-500/20">
                <div class="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 sm:gap-4">
                  <div class="flex-1">
                    <h4 class="text-sm sm:text-base font-semibold text-white mb-1 group-hover:text-primary-300 transition-colors">
                      {{ job.position }}
                    </h4>
                    <div class="flex items-center gap-2 mb-2">
                      <div class="w-6 h-6 sm:w-8 sm:h-8 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-full 
                                   flex items-center justify-center">
                        <Building class="w-3 h-3 sm:w-4 sm:h-4 text-white" />
                      </div>
                      <div>
                        <p class="text-xs sm:text-sm font-medium text-primary-300">{{ job.company }}</p>
                        <p class="text-xs text-gray-400">{{ job.location }}</p>
                      </div>
                    </div>
                  </div>
                  
                  <div class="text-right">
                    <div class="flex items-center gap-1 text-xs text-gray-400 mb-2">
                      <Calendar class="w-3 h-3" />
                      <span>{{ job.duration }}</span>
                    </div>
                    <div class="flex flex-wrap gap-1">
                      <span 
                        v-for="tech in job.technologies" 
                        :key="tech"
                        class="bg-gray-700/50 text-gray-300 text-xs px-2 py-0.5 rounded-full 
                               border border-gray-600/30 hover:bg-primary-600/30 hover:border-primary-500/50 
                               hover:text-primary-300 transition-all duration-300"
                      >
                        {{ tech }}
                      </span>
                    </div>
                  </div>
                </div>
                
                <p class="text-xs sm:text-sm text-gray-300 mt-2 group-hover:text-gray-200 transition-colors">
                  {{ job.description }}
                </p>
                
                <ul class="mt-2 space-y-1">
                  <li 
                    v-for="achievement in job.achievements" 
                    :key="achievement"
                    class="text-xs text-gray-400 flex items-start gap-2 group-hover:text-gray-300 transition-colors"
                  >
                    <div class="w-1 h-1 bg-primary-500 rounded-full mt-1.5 flex-shrink-0 
                                 group-hover:bg-primary-400 transition-colors"></div>
                    <span>{{ achievement }}</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <!-- Academic Background -->
        <div>
          <transition appear name="slide-up">
            <h3 v-reveal class="text-base sm:text-lg md:text-xl font-semibold mb-2 sm:mb-3 md:mb-4 text-center text-white">
              Academic Foundation
            </h3>
          </transition>
          <p class="text-center text-gray-400 dark:text-gray-500 text-sm max-w-3xl mx-auto mb-6">
            My academic journey in Software Engineering has provided me with strong theoretical foundations 
            and practical skills that complement my professional experience.
          </p>
          
          <div class="max-w-4xl mx-auto space-y-3 sm:space-y-4 relative timeline">
            <div
              v-for="(edu, index) in education"
              :key="edu.id"
              v-reveal="index * 90"
              class="education-card group"
            >
              <div class="bg-gray-800/50 backdrop-blur-sm rounded-lg p-3 sm:p-4 border border-gray-700/50 
                         hover:border-primary-500/50 transition-all duration-500 transform 
                         hover:scale-105 hover:shadow-xl hover:shadow-primary-500/20">
                <div class="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 sm:gap-4">
                  <div class="flex-1">
                    <span class="inline-block mb-1.5 px-2 py-0.5 rounded text-[10px] font-semibold uppercase tracking-wide
                                 bg-primary-600/25 text-primary-300 border border-primary-500/40">
                      {{ educationTypeLabel(edu.educationType) }}
                    </span>
                    <h4 class="text-sm sm:text-base font-semibold text-white mb-1 group-hover:text-primary-300 transition-colors">
                      {{ edu.degree }}
                    </h4>
                    <div class="flex items-center gap-2 mb-2">
                      <div class="w-6 h-6 sm:w-8 sm:h-8 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full 
                                   flex items-center justify-center">
                        <GraduationCap class="w-3 h-3 sm:w-4 sm:h-4 text-white" />
                      </div>
                      <div>
                        <p class="text-xs sm:text-sm font-medium text-primary-300">{{ edu.school }}</p>
                        <p class="text-xs text-gray-400">{{ edu.location }}</p>
                      </div>
                    </div>
                  </div>
                  
                  <div class="text-right">
                    <div class="flex items-center gap-1 text-xs text-gray-400 mb-2">
                      <Calendar class="w-3 h-3" />
                      <span>{{ edu.duration }}</span>
                    </div>
                    <div class="text-xs font-medium text-green-400">
                      {{ edu.status }}
                    </div>
                  </div>
                </div>
                
                <p class="text-xs sm:text-sm text-gray-300 mt-2 group-hover:text-gray-200 transition-colors">
                  {{ edu.description }}
                </p>
                
                <div class="mt-2">
                  <p class="text-xs text-gray-400 mb-1">Relevant Coursework:</p>
                  <div class="flex flex-wrap gap-1">
                    <span 
                      v-for="course in edu.coursework" 
                      :key="course"
                      class="bg-gray-700/50 text-gray-300 text-xs px-2 py-0.5 rounded-full 
                             border border-gray-600/30 hover:bg-blue-600/30 hover:border-blue-500/50 
                             hover:text-blue-300 transition-all duration-300"
                    >
                      {{ course }}
                    </span>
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
</script>

<style scoped>
.timeline::before {
  content: '';
  position: absolute;
  left: -14px;
  top: 0;
  bottom: 0;
  width: 2px;
  border-radius: 999px;
  background: linear-gradient(to bottom, transparent, rgba(161, 193, 129, 0.55), rgba(250, 240, 202, 0.3), transparent);
  animation: timeline-glow 4s ease-in-out infinite;
}

@media (max-width: 640px) {
  .timeline::before {
    display: none;
  }
}

@keyframes timeline-glow {
  0%, 100% { opacity: 0.5; }
  50% { opacity: 1; }
}
</style>
