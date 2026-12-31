<template>
  <section id="contact" class="ui-section section-white">
    <div class="ui-container">
      <div class="text-center mb-8">
        <h2 v-reveal="80" class="section-title">Contact</h2>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <!-- Form -->
        <div v-reveal.left class="ui-card">
          <h3 class="h3-title">Send a message</h3>
          <form @submit.prevent="submitForm" class="mt-5 space-y-4">
            <input type="checkbox" name="botcheck" class="hidden" style="display: none;" />

            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label for="name" class="ui-label">Name <span class="text-accent-600">*</span></label>
                <input type="text" id="name" autocomplete="name" v-model="form.name" required class="ui-input" placeholder="Your name" />
              </div>
              <div>
                <label for="email" class="ui-label">Email <span class="text-accent-600">*</span></label>
                <input type="email" id="email" autocomplete="email" v-model="form.email" required class="ui-input" placeholder="you@example.com" />
              </div>
            </div>

            <div>
              <label for="subject" class="ui-label">Subject <span class="text-accent-600">*</span></label>
              <input type="text" id="subject" v-model="form.subject" required class="ui-input" placeholder="What's this about?" />
            </div>

            <div>
              <label for="message" class="ui-label">Message <span class="text-accent-600">*</span></label>
              <textarea id="message" v-model="form.message" rows="5" required class="ui-textarea" placeholder="Tell me a little about it…"></textarea>
            </div>

            <button type="submit" :disabled="isSubmitting" class="send-btn ui-btn ui-btn--accent w-full disabled:opacity-50 disabled:cursor-not-allowed">
              {{ isSubmitting ? 'Sending…' : 'Send message' }}
              <Send class="send-icon w-5 h-5" :class="{ 'send-icon--busy': isSubmitting }" aria-hidden="true" />
            </button>
          </form>
        </div>

        <!-- Channels -->
        <div v-reveal.right="120" class="ui-card flex flex-col">
          <h3 class="h3-title">Connect</h3>

          <div class="mt-5 space-y-3">
            <div v-if="profile.email" class="ui-tile flex flex-wrap items-center justify-between gap-3 rounded-lg p-4 bg-elevated">
              <div class="flex items-center gap-4 min-w-0">
                <div class="w-12 h-12 rounded-full bg-accent-600 text-white flex items-center justify-center flex-shrink-0">
                  <Mail class="w-6 h-6" />
                </div>
                <div class="min-w-0">
                  <h4 class="font-display text-lg font-semibold text-content">Email</h4>
                  <p class="text-sm text-muted break-all">{{ profile.email }}</p>
                </div>
              </div>
              <a :href="`mailto:${profile.email}`" class="text-brand flex items-center gap-2 text-sm font-medium">
                Write <ExternalLink class="w-4 h-4" />
              </a>
            </div>

            <div v-if="profile.location" class="ui-tile flex flex-wrap items-center justify-between gap-3 rounded-lg p-4 bg-elevated">
              <div class="flex items-center gap-4 min-w-0">
                <div class="w-12 h-12 rounded-full bg-black text-white flex items-center justify-center flex-shrink-0">
                  <MapPin class="w-6 h-6" />
                </div>
                <div class="min-w-0">
                  <h4 class="font-display text-lg font-semibold text-content">Location</h4>
                  <p class="text-sm text-muted break-all">{{ profile.location }}</p>
                </div>
              </div>
            </div>

            <div v-if="profile.githubUrl" class="ui-tile flex flex-wrap items-center justify-between gap-3 rounded-lg p-4 bg-elevated">
              <div class="flex items-center gap-4">
                <div class="w-12 h-12 rounded-full bg-black text-white flex items-center justify-center flex-shrink-0">
                  <Github class="w-6 h-6" />
                </div>
                <div>
                  <h4 class="font-display text-lg font-semibold text-content">GitHub</h4>
                </div>
              </div>
              <a :href="profile.githubUrl" target="_blank" rel="noopener noreferrer" class="text-brand hover:text-accent-600 transition-colors duration-200 flex items-center gap-2 text-sm font-medium">
                Connect <ExternalLink class="w-4 h-4" />
              </a>
            </div>

            <div v-if="profile.instagramUrl" class="ui-tile flex flex-wrap items-center justify-between gap-3 rounded-lg p-4 bg-elevated">
              <div class="flex items-center gap-4">
                <div class="w-12 h-12 rounded-full bg-accent-600 text-white flex items-center justify-center flex-shrink-0">
                  <Instagram class="w-6 h-6" />
                </div>
                <div>
                  <h4 class="font-display text-lg font-semibold text-content">Instagram</h4>
                </div>
              </div>
              <a :href="profile.instagramUrl" target="_blank" rel="noopener noreferrer" class="text-brand hover:text-accent-600 transition-colors duration-200 flex items-center gap-2 text-sm font-medium">
                Connect <ExternalLink class="w-4 h-4" />
              </a>
            </div>

            <div v-if="profile.tiktokUrl" class="ui-tile flex flex-wrap items-center justify-between gap-3 rounded-lg p-4 bg-elevated">
              <div class="flex items-center gap-4">
                <div class="w-12 h-12 rounded-full bg-primary-500 text-white flex items-center justify-center flex-shrink-0">
                  <Music2 class="w-6 h-6" />
                </div>
                <div>
                  <h4 class="font-display text-lg font-semibold text-content">TikTok</h4>
                </div>
              </div>
              <a :href="profile.tiktokUrl" target="_blank" rel="noopener noreferrer" class="text-brand hover:text-accent-600 transition-colors duration-200 flex items-center gap-2 text-sm font-medium">
                Follow <ExternalLink class="w-4 h-4" />
              </a>
            </div>

            <div v-if="profile.whatsappNumber || profile.phone" class="ui-tile flex flex-wrap items-center justify-between gap-3 rounded-lg p-4 bg-elevated">
              <div class="flex items-center gap-4">
                <div class="w-12 h-12 rounded-full bg-primary-500 text-white flex items-center justify-center flex-shrink-0">
                  <MessageCircle class="w-6 h-6" />
                </div>
                <div>
                  <h4 class="font-display text-lg font-semibold text-content">WhatsApp</h4>
                  <p class="text-sm text-muted">{{ profile.whatsappNumber || profile.phone }}</p>
                </div>
              </div>
              <a :href="whatsappLink(profile.whatsappNumber || profile.phone)" target="_blank" rel="noopener noreferrer" class="text-brand hover:text-accent-600 transition-colors duration-200 flex items-center gap-2 text-sm font-medium">
                Message <ExternalLink class="w-4 h-4" />
              </a>
            </div>
          </div>

        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, reactive, computed } from 'vue'
import { Github, Instagram, MessageCircle, Music2, ExternalLink, Mail, MapPin, Send } from 'lucide-vue-next'
import { useToast } from 'vue-toastification'
import { whatsappLink } from '@/utils/whatsapp'
import { usePortfolioStore } from '@/stores/index'

const toast = useToast()
const portfolioStore = usePortfolioStore()
const profile = computed(() => portfolioStore.profile)
const isSubmitting = ref(false)

const form = reactive({ name: '', email: '', subject: '', message: '' })

const submitForm = async () => {
  if (!form.name || !form.email || !form.subject || !form.message) {
    toast.error('Please fill in all required fields')
    return
  }
  isSubmitting.value = true
  try {
    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        access_key: '989ccebe-0e50-4fc5-b7bf-e36f9c2c2a70',
        name: form.name,
        email: form.email,
        subject: `New website message: ${form.subject}`,
        message: form.message,
        from_name: form.name,
      }),
    })
    const result = await response.json()
    if (result.success) {
      toast.success('Thanks! Your message has been sent.')
      Object.assign(form, { name: '', email: '', subject: '', message: '' })
    } else {
      toast.error(result.message || 'Something went wrong. Please try again.')
    }
  } catch (error) {
    console.error('Submission error:', error)
    toast.error('Could not connect to the mail server. Try again later.')
  } finally {
    isSubmitting.value = false
  }
}
</script>

<style scoped>
/* The paper plane lifts off on hover and keeps flying while sending */
.send-icon {
  transition: translate 0.3s ease, rotate 0.3s ease;
}
.send-btn:hover:not(:disabled) .send-icon {
  translate: 4px -3px;
  rotate: 12deg;
}
.send-icon--busy {
  animation: send-fly 0.9s ease-in-out infinite;
}
@keyframes send-fly {
  0% { translate: -6px 4px; opacity: 0.3; }
  50% { translate: 0 0; opacity: 1; }
  100% { translate: 10px -8px; opacity: 0; }
}
</style>
