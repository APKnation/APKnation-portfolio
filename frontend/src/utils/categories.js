/** Project categories. A project stores one or more of these as "web,ai,design". */
export const PROJECT_CATEGORIES = [
  { value: 'web', label: 'Web' },
  { value: 'mobile', label: 'Mobile App' },
  { value: 'desktop', label: 'Desktop App' },
  { value: 'ai', label: 'AI / ML' },
  { value: 'design', label: 'UI/UX Design' },
  { value: 'backend', label: 'Backend / API' },
  { value: 'data', label: 'Data' },
  { value: 'devops', label: 'DevOps / Cloud' },
  { value: 'security', label: 'Cybersecurity' },
  { value: 'blockchain', label: 'Blockchain' },
  { value: 'iot', label: 'IoT' },
  { value: 'game', label: 'Game' },
]

export const parseCategories = (value) =>
  String(value || '')
    .split(',')
    .map((part) => part.trim().toLowerCase())
    .filter(Boolean)

export const categoryLabel = (value) =>
  PROJECT_CATEGORIES.find((c) => c.value === value)?.label || value

export const categoryLabels = (value) => parseCategories(value).map(categoryLabel)
