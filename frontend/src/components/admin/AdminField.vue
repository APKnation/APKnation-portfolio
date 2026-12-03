<template>
  <div>
    <label class="block text-sm font-medium text-slate-200 mb-1.5">
      {{ field.label }}
      <span v-if="field.required" class="text-rose-400">*</span>
    </label>

    <!-- Long text -->
    <textarea
      v-if="field.type === 'textarea'"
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
      <button type="button" class="mt-1.5 text-xs text-sky-300 hover:text-sky-200 transition" @click="formatJson">
        Format JSON
      </button>
    </div>

    <!-- Boolean -->
    <label v-else-if="field.type === 'checkbox'" class="inline-flex items-center gap-2 cursor-pointer">
      <input
        type="checkbox"
        :checked="!!modelValue"
        class="w-5 h-5 rounded border-slate-500 bg-slate-800 accent-emerald-500"
        @change="emit('update:modelValue', $event.target.checked)"
      />
      <span class="text-sm text-slate-300">Enabled</span>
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
    <div v-else-if="field.type === 'image'" class="flex items-start gap-4">
      <img
        v-if="imagePreview"
        :src="imagePreview"
        alt="Current"
        class="w-20 h-20 object-cover rounded-lg border border-slate-600 bg-slate-800"
      />
      <input
        type="file"
        accept="image/*"
        class="block flex-1 w-full text-sm text-slate-300
               file:mr-3 file:px-3 file:py-2 file:rounded-lg file:border-0
               file:bg-slate-700 file:text-white hover:file:bg-slate-600 file:cursor-pointer"
        @change="emit('file', $event.target.files?.[0] || null)"
      />
    </div>

    <!-- Repeatable rows (e.g. skill sub-topics) -->
    <div v-else-if="field.type === 'rows'" class="space-y-2">
      <div
        v-for="(row, index) in rows"
        :key="row.__key || index"
        class="grid gap-2 items-end rounded-lg border border-slate-700 bg-slate-800/60 p-2"
        :style="{ gridTemplateColumns: `repeat(${field.columns.length}, minmax(0, 1fr)) auto` }"
      >
        <div v-for="col in field.columns" :key="col.key">
          <span class="block text-[11px] uppercase tracking-wide text-slate-400 mb-1">{{ col.label }}</span>
          <input
            :type="col.type === 'number' ? 'number' : 'text'"
            :value="row[col.key] ?? ''"
            class="admin-input py-1.5 text-xs"
            @input="updateRow(index, col.key, $event.target.value)"
          />
        </div>
        <button
          type="button"
          class="px-2 py-1.5 rounded-lg text-xs text-rose-300 hover:bg-rose-500/15 transition"
          title="Remove row"
          @click="removeRow(index)"
        >
          ✕
        </button>
      </div>
      <button
        type="button"
        class="text-xs font-medium text-emerald-300 hover:text-emerald-200 transition"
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

    <p v-if="field.hint" class="mt-1.5 text-xs text-slate-400">{{ field.hint }}</p>
    <p v-if="error" class="mt-1.5 text-xs text-rose-300">{{ error }}</p>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { prettyJson } from '@/utils/jsonField'

const props = defineProps({
  field: { type: Object, required: true },
  modelValue: { default: '' },
  imagePreview: { type: String, default: '' },
  options: { type: Array, default: () => [] },
  error: { type: String, default: '' },
})
const emit = defineEmits(['update:modelValue', 'file'])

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

<style scoped>
.admin-input {
  width: 100%;
  border-radius: 0.5rem;
  border: 1px solid #475569;
  background-color: #1e293b;
  color: #e2e8f0;
  padding: 0.55rem 0.75rem;
  font-size: 0.875rem;
  outline: none;
  transition: border-color 0.2s, box-shadow 0.2s;
}
.admin-input:focus {
  border-color: #34d399;
  box-shadow: 0 0 0 2px rgba(52, 211, 153, 0.2);
}
</style>
