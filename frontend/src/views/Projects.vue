<template>
  <section id="projects" class="ui-section section-white">
    <div class="ui-container">
      <div class="text-center max-w-3xl mx-auto">
        <h2 v-reveal="80" class="section-title">Projects</h2>
      </div>

      <!-- Controls -->
      <div class="mt-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4 md:gap-6">
        <div class="filter-row">
          <button
            v-for="category in categories"
            :key="category.key"
            type="button"
            :aria-pressed="activeCategory === category.key"
            @click="activeCategory = category.key"
            class="ui-btn ui-btn--sm shrink-0"
            :class="activeCategory === category.key ? 'ui-btn--primary' : ''"
          >
            {{ category.name }}
            <span class="text-xs opacity-70">{{ category.count }}</span>
          </button>
        </div>

        <div class="relative w-full md:max-w-xs">
          <Search class="absolute left-3 top-1/2 -translate-y-1/2 text-muted w-5 h-5" />
          <input
            v-model="searchQuery"
            type="search"
            aria-label="Search projects"
            placeholder="Search projects…"
            class="ui-input !pl-11"
          />
        </div>
      </div>

      <!-- Grid -->
      <TransitionGroup
        tag="div"
        name="grid"
        class="relative mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4"
      >
        <div v-for="(project, index) in visibleProjects" :key="project.id">
          <ProjectCard v-reveal.zoom="(index % 3) * 110" :project="project" @open="selected = $event" />
        </div>
      </TransitionGroup>

      <div v-if="filteredProjects.length === 0" class="text-center py-10">
        <p class="text-muted">
          {{ portfolioStore.loading ? 'Loading projects…' : 'No projects found matching your criteria.' }}
        </p>
      </div>

      <div class="flex flex-wrap justify-center gap-3 mt-8">
        <button v-if="remaining > 0" type="button" class="ui-btn ui-btn--accent" @click="limit += PAGE">
          Show more ({{ remaining }})
        </button>
        <button v-if="activeCategory !== 'All' || searchQuery" type="button" class="ui-btn" @click="resetFilters">
          Clear filters
        </button>
      </div>
    </div>

    <ProjectModal :project="selected" @close="selected = null" />
  </section>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { usePortfolioStore } from '@/stores/index'
import { Search } from 'lucide-vue-next'
import ProjectCard from '@/components/ProjectCard.vue'
import ProjectModal from '@/components/ProjectModal.vue'
import { parseCategories, categoryLabel } from '@/utils/categories'

const portfolioStore = usePortfolioStore()
const activeCategory = ref('All')
const searchQuery = ref('')
const selected = ref(null)

const PAGE = 9
const limit = ref(PAGE)
watch([activeCategory, searchQuery], () => (limit.value = PAGE))

/* Filters come from the data, so categories added in the admin show up here */
const categories = computed(() => {
  const counts = new Map()
  for (const { category } of portfolioStore.projects) {
    for (const key of parseCategories(category)) {
      counts.set(key, (counts.get(key) || 0) + 1)
    }
  }
  return [
    { key: 'All', name: 'All', count: portfolioStore.projects.length },
    ...[...counts].map(([key, count]) => ({ key, name: categoryLabel(key), count })),
  ]
})

const filteredProjects = computed(() => {
  let projects = portfolioStore.projects

  if (activeCategory.value !== 'All') {
    projects = projects.filter(
      (project) => parseCategories(project.category).includes(activeCategory.value),
    )
  }

  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase()
    projects = projects.filter(
      (project) =>
        project.title.toLowerCase().includes(query) ||
        project.description.toLowerCase().includes(query) ||
        project.technologies.some((tech) => tech.toLowerCase().includes(query)),
    )
  }

  return projects
})

const visibleProjects = computed(() => filteredProjects.value.slice(0, limit.value))
const remaining = computed(() => filteredProjects.value.length - visibleProjects.value.length)

const resetFilters = () => {
  activeCategory.value = 'All'
  searchQuery.value = ''
}
</script>

<style scoped>
/* Phones: one swipeable row of filters instead of a tall wrapped stack */
.filter-row {
  display: flex;
  gap: 8px;
  overflow-x: auto;
  padding-block: 4px 8px;
  scrollbar-width: none;
}
.filter-row::-webkit-scrollbar { display: none; }
@media (min-width: 768px) {
  .filter-row { flex-wrap: wrap; overflow: visible; }
}

/* Cards glide to their new position when filtering */
.grid-move,
.grid-enter-active,
.grid-leave-active {
  transition:
    transform 0.5s cubic-bezier(0.77, 0, 0.175, 1),
    opacity 0.35s ease,
    scale 0.35s ease;
}
.grid-enter-from,
.grid-leave-to {
  opacity: 0;
  scale: 0.85;
}
.grid-leave-active {
  display: none;
}
</style>
