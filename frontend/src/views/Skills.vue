<template>
  <section id="skills" class="ui-section section-white">
    <div class="ui-container">
      <div class="text-center max-w-3xl mx-auto">
        <h2 v-reveal="80" class="section-title">Skills</h2>
      </div>

      <div class="mt-8 space-y-10">
        <!-- Technical skills -->
        <div>
          <h3 class="h3-title text-center">Technical Skills</h3>
          <div class="mt-5 flex flex-wrap justify-center gap-4">
            <div
              v-for="(skill, index) in skills"
              :key="skill.id || skill.name"
              v-reveal="index * 60"
              class="ui-card ui-card--hover"
              :class="skill.topics?.length ? 'w-full md:w-[calc(50%-8px)]' : 'w-[calc(50%-8px)] sm:w-52'"
            >
              <div :class="skill.topics?.length ? 'flex items-start gap-4' : 'flex flex-col items-center text-center'">
                <div
                  class="w-14 h-14 rounded-full overflow-hidden flex items-center justify-center bg-elevated border border-line flex-shrink-0"
                  :class="skill.topics?.length ? '' : 'mb-4'"
                >
                  <img v-if="skill.image" :src="skill.image" :alt="skill.name" class="w-full h-full rounded-full object-cover" />
                  <span v-else class="font-display text-xl font-bold text-brand">{{ initials(skill.name) }}</span>
                </div>
                <div :class="skill.topics?.length ? 'min-w-0 flex-1' : ''">
                  <h4 class="font-display text-lg font-semibold text-content">{{ skill.name }}</h4>
                  <p v-if="skill.summary" class="text-xs text-muted mt-1 line-clamp-2">{{ skill.summary }}</p>
                </div>
              </div>

              <div v-if="skill.level" class="mt-5">
                <div class="flex justify-between text-xs mb-2">
                  <span class="text-muted uppercase tracking-wider">Overall</span>
                  <span class="text-content">{{ skill.level }}%</span>
                </div>
                <div class="w-full overflow-hidden bg-elevated h-1.5">
                  <div class="bar-fill h-1.5 bg-primary-500" :style="{ '--bar-w': `${skill.level}%` }"></div>
                </div>
              </div>

              <div v-if="skill.topics?.length" class="mt-5 pt-5 border-t border-line">
                <div class="grid grid-cols-2 gap-x-4 sm:gap-x-6 gap-y-4">
                  <div v-for="topic in skill.topics" :key="topic.id || topic.name" class="min-w-0 flex flex-col justify-end">
                    <div class="flex justify-between items-end gap-2 text-xs mb-1.5">
                      <span class="text-content font-medium min-w-0 break-words">{{ topic.name }}</span>
                      <span v-if="topic.percent" class="text-muted">{{ topic.percent }}%</span>
                    </div>
                    <div v-if="topic.percent" class="w-full overflow-hidden bg-elevated h-1">
                      <div class="bar-fill h-1 bg-accent-600" :style="{ '--bar-w': `${topic.percent}%` }"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <p v-if="!skills.length" class="text-center text-muted mt-8">
            {{ loading ? 'Loading skills…' : (error || 'No skills yet.') }}
          </p>
        </div>

        <!-- Development approach -->
        <div v-if="devApproaches.length">
          <h3 class="h3-title text-center">Approach</h3>
          <div class="mt-5 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            <div
              v-for="(approach, i) in devApproaches"
              :key="(approach.title || '') + i"
              v-reveal="i * 100"
              class="ui-card ui-card--hover border-t-4"
              :class="approachBorderClass(approach.color)"
            >
              <h4 class="font-display text-xl font-semibold text-content flex items-center gap-3">
                <span class="w-2.5 h-2.5" :class="approachDotClass(approach.color)"></span>
                {{ approach.title }}
              </h4>
              <p class="text-sm text-muted mt-4">{{ approach.description }}</p>
            </div>
          </div>
        </div>

        <!-- Categories -->
        <div v-if="skillCategories.length">
          <h3 class="h3-title text-center">Categories</h3>
          <div class="mt-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div
              v-for="(cat, i) in skillCategories"
              :key="(cat.title || '') + i"
              v-reveal="i * 100"
              class="ui-card ui-card--hover"
            >
              <div class="text-center mb-8">
                <div class="w-16 h-16 mx-auto mb-4 rounded-full bg-accent-600 text-white flex items-center justify-center">
                  <component :is="categoryIcon(cat)" class="w-8 h-8" />
                </div>
                <h4 class="font-display text-xl font-bold text-content">{{ cat.title }}</h4>
                <p class="text-sm text-muted">{{ cat.subtitle }}</p>
              </div>
              <div class="space-y-5">
                <div v-for="(item, j) in (cat.items || [])" :key="(item.name || '') + j">
                  <div class="flex justify-between text-sm mb-1.5">
                    <span class="text-content font-medium">{{ item.name }}</span>
                    <span class="text-brand">{{ item.percent }}%</span>
                  </div>
                  <div class="w-full overflow-hidden bg-elevated h-1.5">
                    <div class="bar-fill h-1.5 bg-primary-500" :style="{ '--bar-w': `${item.percent}%` }"></div>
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
import { usePortfolioStore } from '@/stores/index'
import { Code, Server, Wrench } from 'lucide-vue-next'

const portfolioStore = usePortfolioStore()
const skills = computed(() => portfolioStore.skills)
const loading = computed(() => portfolioStore.loading)
const error = computed(() => portfolioStore.error)

const initials = (name = '') =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('')

const devApproaches = computed(() => portfolioStore.profile?.devApproaches || [])
const skillCategories = computed(() => portfolioStore.profile?.skillCategories || [])

const approachBorderClass = (color) => ({
  green: 'border-primary-500',
  purple: 'border-accent-600',
}[color] || 'border-content')

const approachDotClass = (color) => ({
  green: 'bg-primary-500',
  purple: 'bg-accent-600',
}[color] || 'bg-black')

const categoryIcon = (cat) => {
  const t = (cat.theme || '').toLowerCase()
  const title = (cat.title || '').toLowerCase()
  if (t === 'green' || title.includes('backend') || title.includes('server')) return Server
  if (t === 'purple' || title.includes('tool')) return Wrench
  return Code
}
</script>

<style scoped>
.bar-fill {
  width: 0;
  transition: width 1.2s ease-in-out 0.2s;
}
[data-shown] .bar-fill {
  width: var(--bar-w, 0%);
}
@media (prefers-reduced-motion: reduce) {
  .bar-fill {
    width: var(--bar-w, 0%);
    transition: none;
  }
}
</style>
