// JSON textareas keep a string while editing, but loaded values arrive as
// arrays/objects. Accept both so an untouched field still saves correctly.
export const parseJsonField = (value, fallback = []) => {
  if (value === null || value === undefined || value === '') return fallback
  if (Array.isArray(value) || typeof value === 'object') return value
  if (typeof value !== 'string') return fallback

  try {
    const parsed = JSON.parse(value)
    return parsed === null ? fallback : parsed
  } catch (error) {
    const trimmed = value.trim()
    const preview = trimmed.length > 48 ? `${trimmed.slice(0, 48)}…` : trimmed
    throw new Error(
      `“${preview || '(empty)'}” is not valid JSON. Enter a JSON list or object, e.g. ["Hard work", "Teamwork"]. Check quotes and commas.`,
    )
  }
}

export const prettyJson = (value) => {
  if (typeof value === 'string') {
    try {
      return JSON.stringify(JSON.parse(value), null, 2)
    } catch (error) {
      return null
    }
  }
  return JSON.stringify(value ?? [], null, 2)
}
