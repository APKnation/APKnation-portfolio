// Education qualification types shared by the admin form and public pages.
export const EDUCATION_TYPES = [
  { value: 'veta', label: 'VETA' },
  { value: 'degree', label: 'Degree' },
  { value: 'diploma', label: 'Diploma' },
  { value: 'advanced_certificate', label: 'Advanced Certificate' },
  { value: 'secondary', label: 'Secondary Education' },
  { value: 'primary', label: 'Primary Education' },
]

export const educationTypeLabel = (value) =>
  EDUCATION_TYPES.find((item) => item.value === value)?.label || value || ''
