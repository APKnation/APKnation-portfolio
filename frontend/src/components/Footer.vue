<template>
  <footer class="border-t border-line bg-elevated text-content">
    <!-- Brand moment CTA -->
    <div class="brand-block text-white">
      <div class="ui-container py-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        <div>
          <h2 class="h3-title !text-white">Have a project in mind?</h2>
        </div>
        <router-link to="/contact" class="ui-btn ui-btn--primary !border-white !text-white">
          Start a conversation
        </router-link>
      </div>
    </div>

    <div class="ui-container py-8">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
        <!-- Explore -->
        <div>
          <h4 class="h3-title text-base">Explore</h4>
          <ul class="mt-3 grid grid-cols-2 gap-x-6 gap-y-1">
            <li v-for="item in quickLinks" :key="item.path">
              <router-link
                :to="item.path"
                class="text-sm text-content hover:text-brand transition-colors duration-200"
              >
                {{ item.name }}
              </router-link>
            </li>
          </ul>
        </div>

        <!-- Newsletter -->
        <div>
          <h4 class="h3-title text-base">Stay updated</h4>
          <form @submit.prevent="subscribeNewsletter" class="mt-4 flex flex-col sm:flex-row md:flex-col xl:flex-row gap-2">
            <input
              v-model="email"
              type="email"
              placeholder="Your email address"
              required
              class="ui-input min-w-0 flex-1"
              aria-label="Enter your email address"
            />
            <button
              type="submit"
              :disabled="isSubscribing"
              class="ui-btn ui-btn--primary whitespace-nowrap disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {{ isSubscribing ? 'Subscribing…' : 'Subscribe' }}
            </button>
          </form>
        </div>
      </div>

      <!-- Bottom -->
      <div class="mt-8 pt-5 border-t border-line flex flex-col sm:flex-row items-center justify-between gap-4">
        <p class="text-sm text-muted">
          © {{ currentYear }} {{ profile.name }}. All rights reserved.
        </p>
        <div class="flex items-center gap-4">
          <a
            v-for="social in socialLinks"
            :key="social.name"
            :href="social.url"
            :aria-label="`Visit my ${social.name} profile`"
            target="_blank"
            rel="noopener noreferrer"
            class="text-content hover:text-brand transition-colors duration-200 focus-visible:shadow-focus rounded"
          >
            <component :is="social.icon" class="h-5 w-5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { ref, computed } from 'vue'
import { Github, Instagram, MessageCircle, Music2 } from 'lucide-vue-next'
import { whatsappLink } from '@/utils/whatsapp'
import { useToast } from 'vue-toastification'
import { usePortfolioStore } from '@/stores/index'

const toast = useToast()
const portfolioStore = usePortfolioStore()
const profile = computed(() => portfolioStore.profile)
const email = ref('')
const isSubscribing = ref(false)

const quickLinks = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Skills', path: '/skills' },
  { name: 'Experience', path: '/experience' },
  { name: 'Projects', path: '/projects' },
  { name: 'Contact', path: '/contact' },
]

const socialLinks = computed(() => {
  const p = profile.value || {}
  return [
    { name: 'GitHub', url: p.githubUrl || 'https://github.com/', icon: Github },
    { name: 'TikTok', url: p.tiktokUrl, icon: Music2 },
    { name: 'Instagram', url: p.instagramUrl || 'https://instagram.com/', icon: Instagram },
    { name: 'WhatsApp', url: whatsappLink(p.whatsappNumber || p.phone), icon: MessageCircle },
  ].filter((s) => s.url)
})

const currentYear = computed(() => new Date().getFullYear())

const subscribeNewsletter = async () => {
  if (!email.value) return
  isSubscribing.value = true
  try {
    await new Promise((resolve) => setTimeout(resolve, 1000))
    toast.success('Successfully subscribed to newsletter!')
    email.value = ''
  } catch (error) {
    toast.error('Failed to subscribe. Please try again.')
  } finally {
    isSubscribing.value = false
  }
}
</script>
