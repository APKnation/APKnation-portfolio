<template>
  <div class="min-h-screen flex items-center justify-center px-4 py-12 relative overflow-hidden">
    <div class="aurora-blob aurora-1 w-72 h-72 bg-emerald-300/20 -top-20 -left-20" />
    <div class="aurora-blob aurora-2 w-80 h-80 bg-sky-300/20 -bottom-24 -right-20" />

    <div class="w-full max-w-md relative">
      <div class="text-center mb-8">
        <div class="inline-flex items-center justify-center w-16 h-16 rounded-2xl
                    bg-emerald-400/10 border border-emerald-300/30 text-3xl">
          🔐
        </div>
        <h1 class="mt-5 text-3xl font-bold text-white">Admin Login</h1>
        <p class="mt-2 text-sm text-slate-300">Sign in to manage your portfolio.</p>
      </div>

      <form class="admin-card p-6 sm:p-8 space-y-5" @submit.prevent="submit">
        <div v-if="error" class="admin-alert">{{ error }}</div>

        <div>
          <label for="admin-username" class="block text-sm font-medium text-slate-200 mb-1.5">Username</label>
          <div class="relative">
            <User class="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              id="admin-username"
              v-model="username"
              type="text"
              autocomplete="username"
              placeholder="Your username"
              class="admin-input pl-10"
              required
            />
          </div>
        </div>

        <div>
          <label for="admin-password" class="block text-sm font-medium text-slate-200 mb-1.5">Password</label>
          <div class="relative">
            <Lock class="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              id="admin-password"
              v-model="password"
              :type="showPassword ? 'text' : 'password'"
              autocomplete="current-password"
              placeholder="Your password"
              class="admin-input pl-10 pr-10"
              required
            />
            <button
              type="button"
              class="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white transition"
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
        <router-link to="/" class="text-sm text-slate-300 hover:text-white transition">
          ← Back to portfolio
        </router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useToast } from 'vue-toastification'
import { User, Lock, Eye, EyeOff, ArrowRight } from 'lucide-vue-next'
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
