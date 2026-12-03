<template>
  <div>
    <div class="flex items-center justify-between gap-4 mb-6 flex-wrap">
      <div>
        <h2 class="text-2xl font-bold text-white">Profile</h2>
        <p class="text-sm text-slate-400 mt-1">Edit your identity, about text, contact details and extra content.</p>
      </div>
      <button class="admin-btn-ghost" @click="load">↻ Reload</button>
    </div>

    <div v-if="error" class="admin-alert mb-4">{{ error }}</div>
    <div v-if="formError" class="admin-alert mb-4">{{ formError }}</div>

    <form v-if="!loading" class="grid grid-cols-1 gap-6" @submit.prevent="save">
      <section v-for="section in sections" :key="section.title" class="admin-card p-6">
        <h3 class="text-lg font-semibold text-white">{{ section.title }}</h3>
        <p v-if="section.description" class="text-sm text-slate-400 mt-1">{{ section.description }}</p>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-5 mt-5">
          <AdminField
            v-for="field in section.fields"
            :key="field.key"
            :field="field"
            :model-value="form[field.key]"
            :error="fieldErrors[field.key]"
            @update:model-value="updateField(field.key, $event)"
          />
        </div>
      </section>

      <div class="sticky bottom-4 flex items-center justify-between gap-3 rounded-xl bg-slate-900/90 backdrop-blur border border-slate-700 px-5 py-4">
        <span class="text-sm text-rose-300">{{ formError }}</span>
        <button class="admin-btn-primary" :disabled="saving">
          {{ saving ? 'Saving…' : 'Save changes' }}
        </button>
      </div>
    </form>
    <div v-else class="admin-card p-8 text-center text-slate-400">Loading…</div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useToast } from 'vue-toastification'
import { useAuthStore, usePortfolioStore } from '@/stores/index'
import { profileSections } from './configs'
import { parseJsonField } from '@/utils/jsonField'
import AdminField from './AdminField.vue'

const auth = useAuthStore()
const portfolio = usePortfolioStore()
const toast = useToast()

const sections = profileSections
const form = ref({})
const loading = ref(false)
const saving = ref(false)
const error = ref('')
const formError = ref('')
const fieldErrors = ref({})

const updateField = (key, value) => {
  form.value[key] = value
  fieldErrors.value[key] = ''
}

const load = async () => {
  loading.value = true
  error.value = ''
  try {
    const data = await auth.apiFetch('/api/admin/profile/')
    const next = {}
    for (const section of sections) {
      for (const field of section.fields) {
        next[field.key] = data?.[field.key] ?? (field.type === 'json' ? [] : '')
      }
    }
    form.value = next
  } catch (e) {
    error.value = e.message
  } finally {
    loading.value = false
  }
}

const save = async () => {
  formError.value = ''
  fieldErrors.value = {}
  const payload = {}
  const problems = []

  for (const section of sections) {
    for (const field of section.fields) {
      const value = form.value[field.key]
      if (field.type === 'json') {
        try {
          payload[field.key] = parseJsonField(value)
        } catch (e) {
          fieldErrors.value[field.key] = e.message
          problems.push(`${field.label}: ${e.message}`)
        }
      } else {
        payload[field.key] = value
      }
    }
  }

  if (problems.length) {
    formError.value = problems.join('  ')
    return
  }

  saving.value = true
  try {
    await auth.apiFetch('/api/admin/profile/', { method: 'POST', body: JSON.stringify(payload) })
    toast.success('Profile saved.')
    await portfolio.fetchFromApi()
    await load()
  } catch (e) {
    formError.value = e.message
  } finally {
    saving.value = false
  }
}

onMounted(load)
</script>
