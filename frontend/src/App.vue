<template>
  <div id="app" class="min-h-screen flex flex-col" :class="{ dark: useDark }">
    <template v-if="!isAdminRoute">
      <a href="#main" class="skip-link">Skip to content</a>
      <ScrollProgress />
      <Navbar />
    </template>

    <main id="main" class="flex-1" :class="{ 'pt-20': $route.path !== '/' && !isAdminRoute }">
      <router-view v-slot="{ Component, route }">
        <transition :name="route.meta.transition || 'fade'" mode="out-in">
          <component :is="Component" :key="route.path" />
        </transition>
      </router-view>
    </main>

    <Footer v-if="!isAdminRoute" />
  </div>
</template>

<script setup>
import { computed, onMounted, watchEffect } from 'vue'
import { useRoute } from 'vue-router'
import { useThemeStore, usePortfolioStore } from '@/stores/index'
import Navbar from '@/components/Navbar.vue'
import Footer from '@/components/Footer.vue'
import ScrollProgress from '@/components/ScrollProgress.vue'

const themeStore = useThemeStore()
const portfolioStore = usePortfolioStore()
const route = useRoute()

const isDarkMode = computed(() => themeStore.isDarkMode)
const isAdminRoute = computed(
  () => Boolean(route.meta.standalone) || route.path.startsWith('/admin'),
)

const useDark = computed(() => isDarkMode.value && !isAdminRoute.value)
watchEffect(() => document.documentElement.classList.toggle('dark', useDark.value))

onMounted(() => {
  portfolioStore.fetchFromApi()
})
</script>

<style>
.skip-link {
  position: fixed;
  top: 8px;
  left: 8px;
  z-index: 2147483647;
  padding: 8px 16px;
  border-radius: 8px;
  background: #000;
  color: #fff;
  transform: translateY(-200%);
}
.skip-link:focus {
  transform: none;
}

/* Quick, flat route transitions */
.fade-enter-active,
.slide-up-enter-active {
  transition:
    opacity 0.2s ease-in-out,
    transform 0.2s ease-in-out;
}
.fade-leave-active,
.slide-up-leave-active {
  transition:
    opacity 0.2s ease-in-out,
    transform 0.2s ease-in-out;
}
.fade-enter-from,
.slide-up-enter-from {
  opacity: 0;
  transform: translateY(12px);
}
.fade-leave-to,
.slide-up-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}
</style>
