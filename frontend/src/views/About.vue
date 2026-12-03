<template>
  <section id="about" class="ui-section section-elevated">
    <div class="ui-container">
      <div class="text-center max-w-3xl mx-auto">
        <h2 v-reveal="80" class="section-title">About Me</h2>
        <div v-reveal="140" class="ui-rule mx-auto mt-6"></div>
      </div>

      <div class="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
        <!-- Profile card -->
        <div v-reveal.left class="lg:col-span-1">
          <div class="ui-card ui-card--hover overflow-hidden !p-0 h-full flex flex-col">
            <!-- Brand band -->
            <div class="brand-block h-36 flex items-center justify-center">
              <img
                :src="profile.aboutImage || defaultPhoto"
                :alt="profile.name"
                class="w-28 h-28 rounded-full object-cover border-4 border-white"
                :class="profile.aboutImage ? 'object-top' : 'object-[50%_28%]'"
              />
            </div>

            <div class="p-6 flex flex-col flex-1">
              <h3 class="h3-title text-center">{{ profile.name }}</h3>
              <p class="text-center text-sm text-muted mt-1">{{ profile.title }}</p>

              <!-- Stats -->
              <div class="grid grid-cols-3 gap-2 mt-6 pt-6 border-t border-line">
                <div class="text-center">
                  <div class="font-display text-3xl font-bold text-content">
                    <AnimatedNumber :value="profile.yearsExperience" />
                  </div>
                  <div class="text-[11px] uppercase tracking-widest text-muted">Years</div>
                </div>
                <div class="text-center">
                  <div class="font-display text-3xl font-bold text-brand">
                    <AnimatedNumber :value="profile.projectsCount" />
                  </div>
                  <div class="text-[11px] uppercase tracking-widest text-muted">Projects</div>
                </div>
                <div class="text-center">
                  <div class="font-display text-3xl font-bold text-accent-600">
                    <AnimatedNumber :value="profile.skillsCount" />
                  </div>
                  <div class="text-[11px] uppercase tracking-widest text-muted">Skills</div>
                </div>
              </div>

              <!-- Key facts -->
              <div class="my-6 space-y-3">
                <div class="flex items-start gap-3">
                  <span class="w-2 h-2 bg-primary-500 mt-2 flex-shrink-0"></span>
                  <div>
                    <p class="text-xs uppercase tracking-wider text-muted">Education</p>
                    <p class="text-sm text-content">{{ educationLabel }}</p>
                  </div>
                </div>
                <div class="flex items-start gap-3">
                  <span class="w-2 h-2 bg-accent-600 mt-2 flex-shrink-0"></span>
                  <div>
                    <p class="text-xs uppercase tracking-wider text-muted">Experience</p>
                    <p class="text-sm text-content">{{ experienceLabel }}</p>
                  </div>
                </div>
                <div class="flex items-start gap-3">
                  <span class="w-2 h-2 bg-black mt-2 flex-shrink-0"></span>
                  <div>
                    <p class="text-xs uppercase tracking-wider text-muted">Focus</p>
                    <p class="text-sm text-content">{{ profile.title }}</p>
                  </div>
                </div>
              </div>

              <!-- Core values tags -->
              <div v-if="profile.coreValuesTags?.length" class="mt-6">
                <p class="text-xs uppercase tracking-wider text-muted mb-3">Core values</p>
                <div class="flex flex-wrap gap-2">
                  <span
                    v-for="(tag, i) in (profile.coreValuesTags || [])"
                    :key="tag + i"
                    :class="tagChipClass(i)"
                    class="ui-tag"
                  >{{ tag }}</span>
                </div>
              </div>

              <router-link to="/contact" class="ui-btn ui-btn--primary w-full mt-auto">
                Get in touch
              </router-link>
            </div>
          </div>
        </div>

        <!-- Long-form content -->
        <div v-reveal.right="120" class="lg:col-span-2">
          <div class="ui-card h-full flex flex-col justify-between gap-6">
            <div>
              <h3 class="h3-title flex items-center gap-3">
                <span class="w-3 h-3 bg-primary-500"></span>
                Background
              </h3>
              <div class="mt-4 space-y-3 text-base text-content">
                <p v-if="profile.aboutBio1">{{ profile.aboutBio1 }}</p>
                <p v-if="profile.aboutBio2">{{ profile.aboutBio2 }}</p>
                <p v-if="profile.aboutBio3">{{ profile.aboutBio3 }}</p>
                <p v-if="profile.aboutSummary" class="p-4 rounded-lg bg-elevated text-base">{{ profile.aboutSummary }}</p>
              </div>
            </div>

            <div v-if="profile.coreValues?.length" class="pt-6 border-t border-line">
              <h3 class="h3-title flex items-center gap-3">
                <span class="w-3 h-3 bg-accent-600"></span>
                Values
              </h3>
              <div class="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div
                  v-for="(val, i) in (profile.coreValues || [])"
                  :key="(val.title || '') + i"
                  class="ui-tile p-4 rounded-lg bg-elevated border-l-4 border-accent-600"
                >
                  <p class="font-display text-lg font-semibold text-content">{{ val.title }}</p>
                  <p class="text-sm text-muted mt-1">{{ val.description }}</p>
                </div>
              </div>
            </div>

            <div class="pt-6 border-t border-line">
              <h3 class="h3-title flex items-center gap-3">
                <span class="w-3 h-3 bg-black"></span>
                Details
              </h3>
              <div class="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div class="ui-tile flex items-center gap-4 rounded-lg p-4 bg-elevated">
                  <MapPin class="w-5 h-5 text-brand flex-shrink-0" />
                  <div>
                    <p class="text-xs uppercase tracking-wider text-muted">Location</p>
                    <p class="text-sm text-content">{{ profile.location }}</p>
                  </div>
                </div>
                <div class="ui-tile flex items-center gap-4 rounded-lg p-4 bg-elevated">
                  <Mail class="w-5 h-5 text-brand flex-shrink-0" />
                  <div>
                    <p class="text-xs uppercase tracking-wider text-muted">Email</p>
                    <p class="text-sm text-content break-all">{{ profile.email }}</p>
                  </div>
                </div>
                <div class="ui-tile flex items-center gap-4 rounded-lg p-4 bg-elevated">
                  <Phone class="w-5 h-5 text-brand flex-shrink-0" />
                  <div>
                    <p class="text-xs uppercase tracking-wider text-muted">Phone</p>
                    <p class="text-sm text-content">{{ profile.phone }}</p>
                  </div>
                </div>
                <div class="flex items-center justify-center">
                  <a :href="profile.resumeUrl || '#'" download class="ui-btn w-full">
                    <Download class="w-4 h-4" />
                    Download resume
                  </a>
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
import { MapPin, Mail, Phone, Download } from 'lucide-vue-next'
import defaultPhoto from '@/assets/images/profile.jpg'
import AnimatedNumber from '@/components/AnimatedNumber.vue'
import { usePortfolioStore } from '@/stores/index'
import { educationTypeLabel } from '@/utils/education'

const portfolioStore = usePortfolioStore()
const profile = computed(() => portfolioStore.profile)

const educationLabel = computed(() => {
  const first = portfolioStore.education?.[0]
  if (!first) return 'Software Engineering'
  const type = educationTypeLabel(first.educationType)
  return type ? `${type}, ${first.degree || 'Software Engineering'}` : first.degree
})
const experienceLabel = computed(() => portfolioStore.experiences?.[0]?.position || profile.value.title)

const tagChipClass = (i) => (['ui-tag--accent', '', 'ui-tag--accent'][i % 3])
</script>
