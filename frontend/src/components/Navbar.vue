<template>
  <nav class="site-nav border-b border-line" :class="{ 'site-nav--scrolled': scrolled }">
    <div class="ui-container">
      <div class="flex justify-between items-center h-20">
        <!-- Brand -->
        <router-link
          to="/"
          class="flex items-center gap-3 font-display text-2xl font-bold text-content
                 hover:text-brand transition-colors duration-200"
        >
          <span class="brand-avatar" aria-hidden="true">
            <span class="brand-crop">
              <img :src="profile.heroImage || defaultPhoto" alt="" />
            </span>
          </span>
          <span>APKnation<span class="text-accent-600">.</span></span>
        </router-link>

        <!-- Desktop navigation -->
        <div class="hidden lg:flex items-center gap-1">
          <router-link
            v-for="item in menuItems"
            :key="item.name"
            :to="item.path"
            class="nav-link px-3 py-2 text-sm font-medium text-content
                   hover:text-brand transition-colors duration-200"
            :class="{ 'text-brand': $route.path === item.path }"
          >
            {{ item.name }}
          </router-link>
          <button
            type="button"
            class="ml-2 w-10 h-10 inline-flex items-center justify-center rounded-full text-content hover:bg-elevated"
            :aria-label="isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'"
            @click="themeStore.toggleTheme()"
          >
            <Sun v-if="isDarkMode" class="w-5 h-5" />
            <Moon v-else class="w-5 h-5" />
          </button>
        </div>

        <!-- Mobile toggle -->
        <button
          @click="toggleMobileMenu"
          :aria-expanded="isMobileMenuOpen"
          aria-controls="mobile-menu"
          class="lg:hidden inline-flex items-center justify-center p-2 rounded-input
                 text-content hover:bg-elevated focus-visible:shadow-focus
                 transition-all duration-200 ease-in-out"
          aria-label="Toggle menu"
        >
          <Menu v-if="!isMobileMenuOpen" class="h-6 w-6" />
          <X v-else class="h-6 w-6" />
        </button>
      </div>
    </div>

    <!-- Mobile panel -->
    <transition
      enter-active-class="transition duration-200 ease-in-out"
      enter-from-class="opacity-0 -translate-y-2"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition duration-200 ease-in-out"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 -translate-y-2"
    >
      <div
        v-show="isMobileMenuOpen"
        id="mobile-menu"
        class="mobile-panel lg:hidden bg-surface border-t border-line"
      >
        <div class="ui-container py-4 space-y-1">
          <router-link
            v-for="(item, index) in menuItems"
            :key="item.name"
            :to="item.path"
            :style="{ '--i': index }"
            @click="closeMobileMenu"
            class="mobile-link block px-4 py-3 text-sm font-medium text-content
                   hover:text-brand hover:bg-elevated transition-colors duration-200"
            :class="{ 'text-brand bg-elevated': $route.path === item.path }"
          >
            {{ item.name }}
          </router-link>

          <div class="pt-4 mt-2 border-t border-line flex items-center justify-between">
            <button
              @click="themeStore.toggleTheme()"
              class="ui-btn ui-btn--sm"
              :aria-label="isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'"
            >
              <Sun v-if="isDarkMode" class="w-4 h-4" />
              <Moon v-else class="w-4 h-4" />
              <span>{{ isDarkMode ? 'Light mode' : 'Dark mode' }}</span>
            </button>
            <div class="flex items-center gap-4">
              <a
                v-if="profile.githubUrl"
                :href="profile.githubUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="text-content hover:text-brand transition-colors duration-200"
                aria-label="GitHub"
              >
                <Github class="w-5 h-5" />
              </a>
              <a
                v-if="profile.instagramUrl"
                :href="profile.instagramUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="text-content hover:text-brand transition-colors duration-200"
                aria-label="Instagram"
              >
                <Instagram class="w-5 h-5" />
              </a>
              <a
                v-if="profile.tiktokUrl"
                :href="profile.tiktokUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="text-content hover:text-brand transition-colors duration-200"
                aria-label="TikTok"
              >
                <Music2 class="w-5 h-5" />
              </a>
              <a
                v-if="profile.whatsappNumber || profile.phone"
                :href="whatsappLink(profile.whatsappNumber || profile.phone)"
                target="_blank"
                rel="noopener noreferrer"
                class="text-content hover:text-brand transition-colors duration-200"
                aria-label="WhatsApp"
              >
                <MessageCircle class="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </transition>
  </nav>
</template>

<script setup>
import { ref, computed, watch, onMounted, onUnmounted } from 'vue'
import { useRoute } from 'vue-router'
import { Menu, X, Github, Instagram, MessageCircle, Music2, Sun, Moon } from 'lucide-vue-next'
import { whatsappLink } from '@/utils/whatsapp'
import { usePortfolioStore, useThemeStore } from '@/stores/index'
import defaultPhoto from '@/assets/images/profile.jpg'

const portfolioStore = usePortfolioStore()
const themeStore = useThemeStore()
const profile = computed(() => portfolioStore.profile)
const isDarkMode = computed(() => themeStore.isDarkMode)
const isMobileMenuOpen = ref(false)
const scrolled = ref(false)

const onScroll = () => {
  scrolled.value = window.scrollY > 24
}

const route = useRoute()
watch(() => route.path, () => (isMobileMenuOpen.value = false))

const onKeydown = (event) => {
  if (event.key === 'Escape') isMobileMenuOpen.value = false
}
const onResize = () => {
  if (window.innerWidth >= 1024) isMobileMenuOpen.value = false
}

watch(isMobileMenuOpen, (open) => {
  document.documentElement.style.overflow = open ? 'hidden' : ''
})

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('keydown', onKeydown)
  window.addEventListener('resize', onResize)
})
onUnmounted(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('keydown', onKeydown)
  window.removeEventListener('resize', onResize)
  document.documentElement.style.overflow = ''
})

const menuItems = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Skills', path: '/skills' },
  { name: 'Experience', path: '/experience' },
  { name: 'Projects', path: '/projects' },
  { name: 'Contact', path: '/contact' },
]

const toggleMobileMenu = () => {
  isMobileMenuOpen.value = !isMobileMenuOpen.value
}
const closeMobileMenu = () => {
  isMobileMenuOpen.value = false
}
</script>

<style scoped>
/* The hero photo doubles as the logo */
.brand-avatar {
  flex-shrink: 0;
  width: 48px;
  height: 48px;
  padding: 2px;
  border-radius: 50%;
  background: linear-gradient(135deg, #326ff8, #82b440);
  transition: rotate 0.4s ease, scale 0.4s ease;
}
.brand-crop {
  display: block;
  width: 100%;
  height: 100%;
  overflow: hidden;
  border-radius: 50%;
  border: 2px solid var(--color-surface, #fff);
}
/* Zoomed towards the face so it is recognisable at logo size */
.brand-crop img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: 50% 30%;
  scale: 1.8;
  transform-origin: 50% 46%;
}
a:hover > .brand-avatar {
  scale: 1.08;
  rotate: -6deg;
}
/* Always pinned to the top. Written here rather than with utility classes so
   the bar keeps its position, layer and background on every page. */
.site-nav {
  position: fixed;
  top: 0;
  left: 0;
  z-index: 1000;
  width: 100%;
  background: var(--color-surface, #fff);
  transition: box-shadow 0.2s ease;
}
.site-nav--scrolled {
  box-shadow: 0 6px 18px -12px rgb(0 0 0 / 0.35);
}
/* Scrollable on short / landscape phones */
.mobile-panel {
  max-height: calc(100vh - 81px);
  max-height: calc(100dvh - 81px);
  overflow-y: auto;
  overscroll-behavior: contain;
}
.mobile-link {
  animation: link-in 0.4s cubic-bezier(0.22, 1, 0.36, 1) both;
  animation-delay: calc(var(--i) * 45ms);
}
@keyframes link-in {
  from { opacity: 0; translate: -20px 0; }
}
.nav-link {
  position: relative;
}
.nav-link::after {
  content: '';
  position: absolute;
  left: 12px;
  right: 12px;
  bottom: 6px;
  height: 2px;
  background: var(--color-primary);
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.2s ease-in-out;
}
.nav-link:hover::after,
.nav-link.router-link-active::after {
  transform: scaleX(1);
}
</style>
