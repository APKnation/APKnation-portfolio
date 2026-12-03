<template>
  <div class="admin-scope min-h-screen flex items-center justify-center px-4 py-12 bg-elevated relative overflow-hidden">
    <div class="absolute top-0 left-0 w-2 h-full bg-primary-500" aria-hidden="true"></div>
    <div class="absolute top-8 right-8 w-20 h-20 bg-accent-500 hidden sm:block" aria-hidden="true"></div>

    <div class="w-full max-w-md relative">
      <div class="text-center mb-8">
        <div class="inline-flex items-center justify-center w-14 h-14 bg-black text-white">
          <ShieldCheck class="w-6 h-6" />
        </div>
        <h1 class="h3-title mt-6">Admin login</h1>
        <p class="text-sm text-muted mt-2">Sign in to manage your content.</p>
      </div>

      <form class="ui-card space-y-6" @submit.prevent="submit">
        <div v-if="error" class="admin-alert">{{ error }}</div>

        <div>
          <label for="admin-username" class="ui-label">Username</label>
          <div class="relative">
            <User class="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
            <input
              id="admin-username"
              v-model="username"
              type="text"
              autocomplete="username"
              placeholder="Your username"
              class="admin-input !pl-10"
              required
            />
          </div>
        </div>

        <div>
          <label for="admin-password" class="ui-label">Password</label>
          <div class="relative">
            <Lock class="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
            <input
              id="admin-password"
              v-model="password"
              :type="showPassword ? 'text' : 'password'"
              autocomplete="current-password"
              placeholder="Your password"
              class="admin-input !pl-10 !pr-10"
              required
            />
            <button
              type="button"
              class="absolute right-3 top-1/2 -translate-y-1/2 text-muted hover:text-black transition-colors duration-200"
              :aria-label="showPassword ? 'Hide password' : 'Show password'"
              @click="showPassword = !showPassword"
            >
              <EyeOff v-if="showPassword" class="w-4 h-4" />
              <Eye v-else class="w-4 h-4" />
            </button>
          </div>
        </div>

        <button type="submit" class="admin-btn-primary w-full py-3" :disabled="loading">
          {{ loading ? 'Signing in…' : 'Sign in' }}
          <ArrowRight v-if="!loading" class="w-4 h-4" />
        </button>
      </form>

      <div class="text-center mt-6">
        <router-link to="/" class="text-sm text-black hover:text-primary-500 transition-colors duration-200">
          ← Back to website
        </router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useToast } from 'vue-toastification'
import { User, Lock, Eye, EyeOff, ArrowRight, ShieldCheck } from 'lucide-vue-next'
import { useAuthStore } from '@/stores/index'

const auth = useAuthStore()
const route = useRoute()
const router = useRouter()
const toast = useToast()

const username = ref('')
const password = ref('')
const showPassword = ref(false)
const error = ref('')
const loading = ref(false)

const submit = async () => {
  error.value = ''
  loading.value = true
  try {
    await auth.login(username.value.trim(), password.value)
    toast.success('Welcome back!')
    router.replace(route.query.redirect || '/admin')
  } catch (e) {
    error.value = e.message || 'Login failed'
  } finally {
    loading.value = false
  }
}
</script>
