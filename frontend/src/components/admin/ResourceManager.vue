<template>
  <div>
    <div class="flex items-center justify-between gap-4 mb-6 flex-wrap">
      <div>
        <h2 class="font-display text-3xl font-bold text-black">{{ config.title }}</h2>
        <p class="text-sm text-muted mt-1">Add, edit and remove {{ config.title.toLowerCase() }}.</p>
      </div>
      <button class="admin-btn-primary" @click="openCreate">+ Add {{ config.singular }}</button>
    </div>

    <div v-if="error" class="admin-alert mb-4">{{ error }}</div>

    <div class="admin-card overflow-x-auto">
      <div v-if="loading" class="p-8 text-center text-muted">Loading…</div>
      <template v-else>
        <table v-if="items.length" class="w-full text-left">
          <thead>
            <tr class="text-xs uppercase tracking-wider text-muted border-b border-line">
              <th v-for="col in config.columns" :key="col.key" class="px-4 py-3 font-semibold">
                {{ col.label }}
              </th>
              <th class="px-4 py-3 text-right font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="item in items"
              :key="item.id"
              class="border-b border-line last:border-0 hover:bg-elevated transition-colors duration-200"
            >
              <td v-for="col in config.columns" :key="col.key" class="px-4 py-3 align-middle">
                <img
                  v-if="col.type === 'image' && item.image"
                  :src="item.image"
                  :alt="item.title || item.name"
                  class="w-12 h-10 object-cover rounded-md border border-line"
                />
                <span v-else-if="col.type === 'image'" class="text-muted text-sm">None</span>
                <span
                  v-else-if="col.type === 'bool'"
                  class="text-xs px-2 py-1 rounded-full"
                  :class="item[col.key] ? 'bg-accent-500 text-black' : 'bg-elevated text-muted'"
                >
                  {{ item[col.key] ? 'Yes' : 'No' }}
                </span>
                <span v-else class="text-sm text-black">{{ displayValue(col, item) }}</span>
              </td>
              <td class="px-4 py-3 text-right whitespace-nowrap">
                <button class="admin-btn-ghost admin-btn-ghost--edit mr-2" @click="openEdit(item)">Edit</button>
                <button class="admin-btn-ghost admin-btn-ghost--delete" @click="remove(item)">Delete</button>
              </td>
            </tr>
          </tbody>
        </table>
        <p v-else class="p-8 text-center text-muted">{{ config.empty }}</p>
      </template>
    </div>

    <!-- Create / edit modal -->
    <div v-if="showModal" class="fixed inset-0 z-modal flex items-center justify-center p-4">
      <div class="absolute inset-0 bg-black/50" @click="closeModal" />
      <div class="admin-card relative w-full max-w-3xl max-h-[90vh] flex flex-col">
        <div class="flex items-center justify-between border-b border-line px-6 py-4">
          <h3 class="font-display text-xl font-semibold text-black">
            {{ editing ? 'Edit' : 'Add' }} {{ config.singular }}
          </h3>
          <button class="text-muted hover:text-black text-xl leading-none" @click="closeModal">✕</button>
        </div>

        <div v-if="formError" class="admin-alert mx-6 mt-4">{{ formError }}</div>

        <form id="admin-resource-form" class="grid grid-cols-1 sm:grid-cols-2 gap-5 px-6 py-5 overflow-y-auto" @submit.prevent="save">
          <AdminField
            v-for="field in config.fields"
            :key="field.key"
            :field="field"
            :model-value="form[field.key]"
            :image-preview="field.type === 'image' && editingItem ? editingItem[field.key] : ''"
            :options="field.optionsResource ? optionLists[field.optionsResource] || [] : []"
            :error="fieldErrors[field.key]"
            @update:model-value="updateField(field.key, $event)"
            @file="imageFile = $event"
          />
        </form>

        <div class="flex items-center justify-between gap-3 border-t border-line px-6 py-4">
          <span class="text-sm font-semibold text-black">{{ formError }}</span>
          <div class="flex gap-3">
            <button class="admin-btn-ghost" @click="closeModal">Cancel</button>
            <button class="admin-btn-primary" :disabled="saving" @click="save">
              {{ saving ? 'Saving…' : 'Save' }}
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, ref, onMounted, watch } from 'vue'
import { useToast } from 'vue-toastification'
import { useAuthStore, usePortfolioStore } from '@/stores/index'
import { resourceConfigs } from './configs'
import { parseJsonField } from '@/utils/jsonField'
import AdminField from './AdminField.vue'
import { parseCategories, categoryLabels } from '@/utils/categories'

const props = defineProps({ resource: { type: String, required: true } })

const auth = useAuthStore()
const portfolio = usePortfolioStore()
const toast = useToast()

const config = computed(() => resourceConfigs[props.resource])
const items = ref([])
const optionLists = ref({})
const loading = ref(false)
const saving = ref(false)
const error = ref('')
const formError = ref('')
const fieldErrors = ref({})
const showModal = ref(false)
const editing = ref(null)
const editingItem = ref(null)
const imageFile = ref(null)
const form = ref({})

const updateField = (key, value) => {
  form.value[key] = value
  fieldErrors.value[key] = ''
}

const blankForm = () => {
  const result = {}
  for (const field of config.value.fields) {
    if (field.type === 'checkbox') result[field.key] = false
    else if (field.type === 'number') result[field.key] = 0
    else if (field.type === 'json') result[field.key] = '[]'
    else result[field.key] = ['rows', 'multiselect'].includes(field.type) ? [] : ''
  }
  return result
}

const fromItem = (item) => {
  const result = blankForm()
  for (const field of config.value.fields) {
    const value = item[field.key]
    if (value === undefined || value === null) continue
    if (field.type === 'multiselect') {
      result[field.key] = parseCategories(value)
    } else if (field.type === 'list') {
      result[field.key] = Array.isArray(value) ? value.join(', ') : ''
    } else if (field.type === 'json') {
      result[field.key] = typeof value === 'string' ? value : JSON.stringify(value, null, 2)
    } else {
      result[field.key] = value
    }
  }
  return result
}

const load = async () => {
  loading.value = true
  error.value = ''
  try {
    items.value = await auth.apiFetch(`/api/admin/${props.resource}/`)
    const referenced = [
      ...new Set(config.value.fields.filter((f) => f.optionsResource).map((f) => f.optionsResource)),
    ]
    await Promise.all(
      referenced.map(async (resource) => {
        optionLists.value[resource] = await auth.apiFetch(`/api/admin/${resource}/`)
      }),
    )
  } catch (e) {
    error.value = e.message
  } finally {
    loading.value = false
  }
}

const displayValue = (col, item) => {
  const field = config.value.fields.find((f) => f.key === col.key)
  if (field?.type === 'multiselect') {
    return categoryLabels(item[col.key]).join(', ')
  }
  if (field?.options) {
    const option = field.options.find((o) =>
      (typeof o === 'object' ? o.value : o) === item[col.key],
    )
    if (option) return typeof option === 'object' ? option.label : option
  }
  return item[col.key]
}

const openCreate = () => {
  editing.value = null
  editingItem.value = null
  imageFile.value = null
  formError.value = ''
  fieldErrors.value = {}
  form.value = blankForm()
  showModal.value = true
}

const openEdit = (item) => {
  editing.value = item.id
  editingItem.value = item
  imageFile.value = null
  formError.value = ''
  fieldErrors.value = {}
  form.value = fromItem(item)
  showModal.value = true
}

const closeModal = () => {
  showModal.value = false
  editing.value = null
  editingItem.value = null
  imageFile.value = null
}

const save = async () => {
  formError.value = ''
  fieldErrors.value = {}
  const missing = config.value.fields.find(
    (f) =>
      f.required &&
      (form.value[f.key] === '' ||
        form.value[f.key] === null ||
        form.value[f.key] === undefined ||
        (f.type === 'multiselect' && !form.value[f.key].length)),
  )
  if (missing) {
    formError.value = `${missing.label} is required.`
    return
  }

  const payload = {}
  const problems = []
  for (const field of config.value.fields) {
    if (field.type === 'image') continue
    let value = form.value[field.key]
    if (field.type === 'multiselect') {
      value = value.join(',')
    } else if (field.type === 'list') {
      value = (typeof value === 'string' ? value : '')
        .split(',')
        .map((part) => part.trim())
        .filter(Boolean)
    } else if (field.type === 'json') {
      try {
        value = parseJsonField(value)
      } catch (e) {
        fieldErrors.value[field.key] = e.message
        problems.push(`${field.label}: ${e.message}`)
        continue
      }
    }
    payload[field.key] = value
  }

  if (problems.length) {
    formError.value = problems.join('  ')
    return
  }

  saving.value = true
  try {
    let body = JSON.stringify(payload)
    if (config.value.fields.some((f) => f.type === 'image')) {
      const formData = new FormData()
      for (const [key, value] of Object.entries(payload)) {
        formData.append(key, value !== null && typeof value === 'object' ? JSON.stringify(value) : String(value ?? ''))
      }
      if (imageFile.value) formData.append('image', imageFile.value)
      body = formData
    }

    const url = editing.value
      ? `/api/admin/${props.resource}/${editing.value}/`
      : `/api/admin/${props.resource}/`
    await auth.apiFetch(url, { method: editing.value ? 'PUT' : 'POST', body })
    toast.success(`${config.value.singular} ${editing.value ? 'updated' : 'added'}.`)
    closeModal()
    await load()
    await portfolio.fetchFromApi()
  } catch (e) {
    formError.value = e.message
  } finally {
    saving.value = false
  }
}

const remove = async (item) => {
  const label = item.title || item.name || item.position || item.degree || `#${item.id}`
  if (!window.confirm(`Delete "${label}"? This cannot be undone.`)) return
  try {
    await auth.apiFetch(`/api/admin/${props.resource}/${item.id}/`, { method: 'DELETE' })
    toast.success('Deleted.')
    await load()
    await portfolio.fetchFromApi()
  } catch (e) {
    error.value = e.message
  }
}

onMounted(load)
watch(() => props.resource, load)
</script>
