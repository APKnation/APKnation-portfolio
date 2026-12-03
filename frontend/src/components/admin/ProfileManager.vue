<template>
  <div>
    <div class="flex items-center justify-between gap-4 mb-6 flex-wrap">
      <div>
        <h2 class="font-display text-3xl font-bold text-black">Profile</h2>
        <p class="text-sm text-muted mt-1">Edit your identity, about text, contact details and extra content.</p>
      </div>
      <button class="admin-btn-ghost" @click="load">↻ Reload</button>
    </div>

    <div v-if="error" class="admin-alert mb-4">{{ error }}</div>
    <div v-if="formError" class="admin-alert mb-4">{{ formError }}</div>

    <form v-if="!loading" class="grid grid-cols-1 gap-6" @submit.prevent="save">
      <section v-for="section in sections" :key="section.title" class="admin-card p-6">
        <h3 class="font-display text-xl font-semibold text-black">{{ section.title }}</h3>
        <p v-if="section.description" class="text-sm text-muted mt-1">{{ section.description }}</p>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-5 mt-5">
          <AdminField
            v-for="field in section.fields"
            :key="field.key"
            :field="field"
            :model-value="form[field.key]"
            :image-preview="field.type === 'image' && !removed[field.key] ? form[field.key] : ''"
            @update:model-value="form[field.key] = $event"
            @file="pickImage(field.key, $event)"
            @remove="removed[field.key] = true"
          />
        </div>
      </section>

      <div class="sticky bottom-4 flex items-center justify-between gap-3 rounded-input bg-white border border-line px-5 py-4">
        <span class="text-sm font-semibold text-black">{{ formError }}</span>
        <button class="admin-btn-primary" :disabled="saving">
          {{ saving ? 'Saving…' : 'Save changes' }}
        </button>
      </div>
    </form>
    <div v-else class="admin-card p-8 text-center text-muted">Loading…</div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useToast } from 'vue-toastification'
import { useAuthStore, usePortfolioStore } from '@/stores/index'
import { profileSections } from './configs'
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
const files = ref({})
const removed = ref({})

const pickImage = (key, file) => {
  if (file) {
    files.value[key] = file
    delete removed.value[key]
  } else {
    delete files.value[key]
  }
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
    files.value = {}
    removed.value = {}
  } catch (e) {
    error.value = e.message
  } finally {
    loading.value = false
  }
}

const save = async () => {
  formError.value = ''
  const payload = {}
  for (const section of sections) {
    for (const field of section.fields) {
      if (field.type !== 'image') payload[field.key] = form.value[field.key]
    }
  }
  for (const key of Object.keys(removed.value)) payload[`remove_${key}`] = true

  saving.value = true
  try {
    let body = JSON.stringify(payload)
    if (Object.keys(files.value).length) {
      body = new FormData()
      for (const [key, value] of Object.entries(payload)) {
        body.append(key, value !== null && typeof value === 'object' ? JSON.stringify(value) : String(value ?? ''))
      }
      for (const [key, file] of Object.entries(files.value)) body.append(key, file)
    }
    await auth.apiFetch('/api/admin/profile/', { method: 'POST', body })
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
