<template>
  <div :class="{ 'sm:col-span-2': field.type === 'multiselect' }">
    <label class="block text-sm font-medium text-black mb-1.5">
      {{ field.label }}
      <span v-if="field.required" class="text-primary-500">*</span>
    </label>

    <!-- Resume: upload a PDF or paste a link -->
    <div v-if="field.type === 'resume'">
      <input
        type="file"
        accept="application/pdf,.pdf"
        class="admin-input"
        :disabled="uploading"
        @change="uploadResume"
      />
      <input
        type="text"
        :value="modelValue ?? ''"
        placeholder="Or paste a link"
        class="admin-input mt-2"
        @input="emit('update:modelValue', $event.target.value)"
      />
      <p class="mt-1.5 text-xs text-muted">
        {{ uploading ? 'Uploading…' : 'PDF, up to 4 MB. Saved as soon as it uploads.' }}
        <a v-if="modelValue" :href="modelValue" target="_blank" rel="noopener" class="ml-1 text-primary-500">View current</a>
      </p>
      <p v-if="uploadError" class="mt-1 text-xs text-red-600">{{ uploadError }}</p>
    </div>

    <!-- Long text -->
    <textarea
      v-else-if="field.type === 'textarea'"
      :value="modelValue ?? ''"
      rows="3"
      class="admin-input"
      @input="emit('update:modelValue', $event.target.value)"
    />

    <!-- JSON: keep the raw string in the form, parse on save -->
    <div v-else-if="field.type === 'json'">
      <textarea
        :value="jsonText"
        rows="5"
        spellcheck="false"
        class="admin-input font-mono text-xs leading-relaxed"
        @input="emit('update:modelValue', $event.target.value)"
      />
      <button type="button" class="mt-1.5 text-xs text-primary-500 hover:text-black transition-colors duration-200" @click="formatJson">
        Format JSON
      </button>
    </div>

    <!-- Boolean -->
    <label v-else-if="field.type === 'checkbox'" class="inline-flex items-center gap-2 cursor-pointer">
      <input
        type="checkbox"
        :checked="!!modelValue"
        class="w-5 h-5 rounded-input border-line bg-white accent-primary-500"
        @change="emit('update:modelValue', $event.target.checked)"
      />
      <span class="text-sm text-black">Enabled</span>
    </label>

    <!-- Select -->
    <select
      v-else-if="field.type === 'select'"
      :value="modelValue ?? ''"
      class="admin-input"
      @change="emit('update:modelValue', $event.target.value)"
    >
      <option value="" disabled>Select…</option>
      <option v-for="opt in resolvedOptions" :key="opt.value" :value="opt.value">
        {{ opt.label }}
      </option>
    </select>

    <!-- Multi select: toggle chips -->
    <div v-else-if="field.type === 'multiselect'" role="group" :aria-label="field.label">
      <div class="flex flex-wrap gap-2">
        <button
          v-for="opt in resolvedOptions"
          :key="opt.value"
          type="button"
          :aria-pressed="selectedValues.includes(opt.value)"
          class="inline-flex items-center gap-1.5 min-h-[40px] px-3 border text-sm rounded transition-colors duration-200"
          :class="selectedValues.includes(opt.value)
            ? 'bg-primary-500 border-primary-500 text-white'
            : 'bg-white border-line text-black hover:border-primary-500'"
          @click="toggleValue(opt.value)"
        >
          <Check v-if="selectedValues.includes(opt.value)" class="w-4 h-4" aria-hidden="true" />
          {{ opt.label }}
        </button>
      </div>
      <div class="mt-2 flex gap-4 text-xs font-medium">
        <button type="button" class="text-primary-500 hover:text-black" @click="selectAll">Select all</button>
        <button type="button" class="text-muted hover:text-black" @click="emit('update:modelValue', [])">Clear</button>
        <span class="text-muted ml-auto">{{ selectedValues.length }} selected</span>
      </div>
    </div>

    <!-- Comma separated list -->
    <input
      v-else-if="field.type === 'list'"
      type="text"
      :value="listText"
      placeholder="One, two, three"
      class="admin-input"
      @input="emit('update:modelValue', $event.target.value)"
    />

    <!-- Image upload -->
    <div v-else-if="field.type === 'image'" class="flex flex-col sm:flex-row items-start gap-4">
      <img
        v-if="localPreview || imagePreview"
        :src="localPreview || imagePreview"
        alt="Current"
        class="w-20 h-20 object-cover rounded-input border border-line bg-elevated"
      />
      <input
        type="file"
        accept="image/*"
        class="block flex-1 w-full text-sm text-black
               file:mr-3 file:px-3 file:py-2 file:rounded-input file:border-0
               file:bg-black file:text-white hover:file:bg-primary-500 file:cursor-pointer"
        @change="pickFile($event.target.files?.[0] || null)"
      />
      <button
        v-if="field.removable && imagePreview && !localPreview"
        type="button"
        class="text-xs font-medium text-black underline hover:text-primary-500"
        @click="emit('remove')"
      >
        Remove
      </button>
    </div>

    <!-- Repeatable rows (e.g. skill sub-topics) -->
    <div v-else-if="field.type === 'rows'" class="space-y-2">
      <div
        v-for="(row, index) in rows"
        :key="row.__key || index"
        class="grid gap-2 items-end rounded-input border border-line bg-elevated p-2"
        :style="{ gridTemplateColumns: `repeat(${field.columns.length}, minmax(0, 1fr)) auto` }"
      >
        <div v-for="col in field.columns" :key="col.key">
          <span class="block text-[11px] uppercase tracking-wide text-muted mb-1">{{ col.label }}</span>
          <input
            :type="col.type === 'number' ? 'number' : 'text'"
            :value="row[col.key] ?? ''"
            class="admin-input py-1.5 text-xs"
            @input="updateRow(index, col.key, $event.target.value)"
          />
        </div>
        <button
          type="button"
          class="px-2 py-1.5 rounded-input text-xs text-black hover:bg-black hover:text-white transition-colors duration-200"
          title="Remove row"
          @click="removeRow(index)"
        >
          ✕
        </button>
      </div>
      <button
        type="button"
        class="text-xs font-medium text-primary-500 hover:text-black transition-colors duration-200"
        @click="addRow"
      >
        + Add {{ field.label.toLowerCase() }}
      </button>
    </div>

    <!-- Text / number -->
    <input
      v-else
      :type="field.type === 'number' ? 'number' : 'text'"
      :value="modelValue ?? ''"
      class="admin-input"
      @input="emit('update:modelValue', field.type === 'number' ? Number($event.target.value) : $event.target.value)"
    />

    <p v-if="field.hint" class="mt-1.5 text-xs text-muted">{{ field.hint }}</p>
    <p v-if="error" class="mt-1.5 text-xs font-semibold text-black">{{ error }}</p>
  </div>
</template>

<script setup>
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import { Check } from 'lucide-vue-next'
import { prettyJson } from '@/utils/jsonField'
import { useAuthStore } from '@/stores/index'

const props = defineProps({
  field: { type: Object, required: true },
  modelValue: { default: '' },
  imagePreview: { type: String, default: '' },
  options: { type: Array, default: () => [] },
  error: { type: String, default: '' },
})
const emit = defineEmits(['update:modelValue', 'file', 'remove'])

const auth = useAuthStore()
const uploading = ref(false)
const uploadError = ref('')
const uploadResume = async (event) => {
  const input = event.target
  const file = input.files?.[0]
  if (!file) return
  uploadError.value = ''
  uploading.value = true
  try {
    const body = new FormData()
    body.append('resume', file)
    const data = await auth.apiFetch('/api/admin/resume/', { method: 'POST', body })
    emit('update:modelValue', data.resume_url)
  } catch (e) {
    uploadError.value = e.message
  } finally {
    uploading.value = false
    input.value = ''
  }
}

/* Show the chosen picture straight away, before saving */
const localPreview = ref('')
const releasePreview = () => {
  if (localPreview.value) URL.revokeObjectURL(localPreview.value)
  localPreview.value = ''
}
const pickFile = (file) => {
  releasePreview()
  if (file) localPreview.value = URL.createObjectURL(file)
  emit('file', file)
}
onBeforeUnmount(releasePreview)
// The edit dialog reuses this component for other records
watch(() => props.imagePreview, releasePreview)

const jsonText = computed(() =>
  typeof props.modelValue === 'string'
    ? props.modelValue
    : JSON.stringify(props.modelValue ?? [], null, 2),
)

const listText = computed(() =>
  Array.isArray(props.modelValue) ? props.modelValue.join(', ') : props.modelValue ?? '',
)

const resolvedOptions = computed(() => {
  if (props.field.options) {
    return props.field.options.map((option) =>
      typeof option === 'object' ? option : { value: option, label: String(option) },
    )
  }
  return props.options.map((item) => ({
    value: item[props.field.optionValue || 'id'],
    label: item[props.field.optionLabel || 'name'],
  }))
})

const selectedValues = computed(() => (Array.isArray(props.modelValue) ? props.modelValue : []))

const toggleValue = (value) => {
  const current = selectedValues.value
  emit(
    'update:modelValue',
    current.includes(value) ? current.filter((v) => v !== value) : [...current, value],
  )
}

const selectAll = () => {
  const all = resolvedOptions.value.map((opt) => opt.value)
  emit('update:modelValue', [...new Set([...selectedValues.value, ...all])])
}

const formatJson = () => {
  const pretty = prettyJson(props.modelValue)
  if (pretty) emit('update:modelValue', pretty)
}

const rows = computed(() => (Array.isArray(props.modelValue) ? props.modelValue : []))

const updateRow = (index, key, value) => {
  const next = rows.value.map((row, i) =>
    i === index ? { ...row, [key]: key === 'percent' || key === 'sort_order' ? Number(value) : value } : row,
  )
  emit('update:modelValue', next)
}

const addRow = () => {
  const row = {}
  for (const col of props.field.columns) row[col.key] = col.type === 'number' ? 0 : ''
  emit('update:modelValue', [...rows.value, row])
}

const removeRow = (index) => {
  emit('update:modelValue', rows.value.filter((_, i) => i !== index))
}
</script>
