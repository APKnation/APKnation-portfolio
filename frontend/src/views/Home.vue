<template>
  <div>
    <!-- Hero -->
    <section
      id="hero"
      class="ui-section section-white !pt-28 !pb-12 lg:!pt-32 lg:!pb-16"
    >
      <div class="hero-bg" aria-hidden="true">
        <span class="hero-blob hero-blob--blue"></span>
        <span class="hero-blob hero-blob--leaf"></span>
      </div>

      <div class="ui-container relative">
        <div
          class="grid grid-cols-1 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] items-center gap-8 lg:gap-12"
        >
          <!-- Portrait (first on small screens) -->
          <transition appear name="slide-up">
            <div class="flex flex-col items-center lg:order-2">
              <div class="portrait-ring">
                <div class="portrait-clip border-4 border-surface">
                  <img
                    :src="photo"
                    :alt="profile.name || 'Profile photo'"
                    class="portrait-img w-full h-full object-cover object-[50%_30%]"
                  />
                </div>
              </div>
              <p
                v-if="profile.location"
                class="relative -mt-5 inline-flex items-center gap-2 rounded border border-line bg-surface px-4 py-2 text-sm font-medium text-content"
              >
                <MapPin class="w-4 h-4 text-brand" aria-hidden="true" />
                {{ profile.location }}
              </p>
            </div>
          </transition>

          <!-- Copy -->
          <transition appear name="slide-up">
            <div class="text-center lg:text-left lg:order-1">
              <h1 class="display-xl text-content">
                Hi, I'm
                <span class="gradient-text block">{{ profile.name }}</span>
              </h1>

              <p class="h4-title font-display mt-2 text-brand min-h-[1.4em]">
                <span>{{ typedTitle }}</span
                ><span class="type-caret" aria-hidden="true"></span>
              </p>

              <p class="lead mt-4 max-w-xl mx-auto lg:mx-0">
                {{ profile.heroIntro }}
              </p>

              <div
                class="mt-6 flex flex-col sm:flex-row gap-3 justify-center lg:justify-start"
              >
                <router-link to="/projects" class="ui-btn ui-btn--accent"
                  >View my work</router-link
                >
                <router-link to="/contact" class="ui-btn"
                  >Get in touch</router-link
                >
              </div>

              <dl
                v-if="stats.length"
                class="mt-8 grid grid-cols-3 divide-x divide-line border-t border-line pt-5 max-w-md mx-auto lg:mx-0"
              >
                <div
                  v-for="stat in stats"
                  :key="stat.label"
                  class="flex flex-col-reverse text-center"
                >
                  <dt class="text-xs uppercase tracking-widest text-muted">
                    {{ stat.label }}
                  </dt>
                  <dd class="font-display text-3xl font-bold text-content">
                    {{ stat.value }}
                  </dd>
                </div>
              </dl>
            </div>
          </transition>
        </div>
      </div>
    </section>

    <!-- Skills ticker: no box, fades out at the edges of the page content -->
    <div v-if="marqueeSkills.length" class="ui-container pb-8">
      <div
        class="py-3 overflow-hidden"
      >
        <div class="marquee-mask overflow-hidden">
          <div class="marquee-track" aria-hidden="true">
            <template v-for="loop in 2" :key="loop">
              <span
                v-for="(name, i) in marqueeSkills"
                :key="`${loop}-${i}`"
                class="flex items-center gap-8 pr-8 text-xs uppercase tracking-[0.25em] text-content"
              >
                {{ name }}
                <span class="w-1.5 h-1.5 bg-primary-500"></span>
              </span>
            </template>
          </div>
        </div>
      </div>
    </div>

    <About />
    <Skills />
    <Experience />
    <Projects />
    <Contact />
  </div>
</template>

<script setup>
import { computed, onUnmounted, ref, watch } from "vue";
import { MapPin } from "lucide-vue-next";
import defaultPhoto from "@/assets/images/profile.jpg";
import About from "./About.vue";
import Skills from "./Skills.vue";
import Experience from "./Experience.vue";
import Projects from "./Projects.vue";
import Contact from "./Contact.vue";
import { usePortfolioStore } from "@/stores/index";

const portfolioStore = usePortfolioStore();
const profile = computed(() => portfolioStore.profile);

const photo = computed(() => profile.value.heroImage || defaultPhoto);
const skills = computed(() => portfolioStore.skills);

const marqueeSkills = computed(() => {
  const names = skills.value.map((skill) => skill.name).filter(Boolean);
  if (!names.length) return [];
  return Array.from(
    { length: Math.ceil(12 / names.length) },
    () => names,
  ).flat();
});

/* Typewriter effect for the job title */
const typedTitle = ref("");
let typeTimer = null;

const startTyping = (text) => {
  clearInterval(typeTimer);
  typedTitle.value = "";
  if (!text) return;
  let index = 0;
  typeTimer = setInterval(() => {
    index += 1;
    typedTitle.value = text.slice(0, index);
    if (index >= text.length) clearInterval(typeTimer);
  }, 55);
};

watch(
  () => profile.value.title,
  (title) => startTyping(title || ""),
  { immediate: true },
);

onUnmounted(() => clearInterval(typeTimer));

/* Admin values may or may not already end in "+" */
const stats = computed(() =>
  [
    { label: "Years", value: profile.value.yearsExperience },
    { label: "Projects", value: profile.value.projectsCount },
    { label: "Skills", value: profile.value.skillsCount },
  ]
    .filter((s) => s.value || s.value === 0)
    .map((s) => ({ ...s, value: `${String(s.value).replace(/\++$/, "")}+` })),
);
</script>
