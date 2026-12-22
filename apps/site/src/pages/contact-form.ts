export type ContactFieldId = 'full-name' | 'mobile' | 'email' | 'message'

export const contactFields: ReadonlyArray<{
  id: ContactFieldId
  label: string
  type?: 'text' | 'email'
  multiline?: boolean
}> = [
  { id: 'full-name', label: 'Full Name' },
  { id: 'mobile', label: 'Mobile No.' },
  { id: 'email', label: 'Email id', type: 'email' },
  { id: 'message', label: 'Message', multiline: true },
]
export type ContactValues = Record<ContactFieldId, string>

const maxLength: Record<ContactFieldId, number> = {
  'full-name': 80,
  mobile: 10,
  email: 120,
  message: 2000,
}

export const emptyContactValues: ContactValues = {
  'full-name': '',
  mobile: '',
  email: '',
  message: '',
}

/** Dialling codes for export partners. India is the default. */
export const countryCodes: ReadonlyArray<{ code: string; name: string }> = [
  { code: '+91', name: 'India' },
  { code: '+1', name: 'United States / Canada' },
  { code: '+44', name: 'United Kingdom' },
  { code: '+49', name: 'Germany' },
  { code: '+33', name: 'France' },
  { code: '+39', name: 'Italy' },
  { code: '+34', name: 'Spain' },
  { code: '+31', name: 'Netherlands' },
  { code: '+32', name: 'Belgium' },
  { code: '+41', name: 'Switzerland' },
  { code: '+43', name: 'Austria' },
  { code: '+45', name: 'Denmark' },
  { code: '+46', name: 'Sweden' },
  { code: '+47', name: 'Norway' },
  { code: '+48', name: 'Poland' },
  { code: '+351', name: 'Portugal' },
  { code: '+30', name: 'Greece' },
  { code: '+90', name: 'Turkey' },
  { code: '+971', name: 'United Arab Emirates' },
  { code: '+966', name: 'Saudi Arabia' },
  { code: '+974', name: 'Qatar' },
  { code: '+965', name: 'Kuwait' },
  { code: '+968', name: 'Oman' },
  { code: '+973', name: 'Bahrain' },
  { code: '+81', name: 'Japan' },
  { code: '+82', name: 'South Korea' },
  { code: '+86', name: 'China' },
  { code: '+852', name: 'Hong Kong' },
  { code: '+65', name: 'Singapore' },
  { code: '+60', name: 'Malaysia' },
  { code: '+62', name: 'Indonesia' },
  { code: '+66', name: 'Thailand' },
  { code: '+84', name: 'Vietnam' },
  { code: '+63', name: 'Philippines' },
  { code: '+61', name: 'Australia' },
  { code: '+64', name: 'New Zealand' },
  { code: '+27', name: 'South Africa' },
  { code: '+254', name: 'Kenya' },
  { code: '+55', name: 'Brazil' },
  { code: '+52', name: 'Mexico' },
  { code: '+54', name: 'Argentina' },
  { code: '+56', name: 'Chile' },
  { code: '+57', name: 'Colombia' },
]

export const defaultCountryCode = '+91'

export function sanitizeContactField(id: ContactFieldId, value: string) {
  if (id === 'full-name') return value.replace(/[^\p{L}\s]/gu, '').slice(0, maxLength[id])
  if (id === 'mobile') return value.replace(/\D/g, '').slice(0, maxLength[id])
  return value.slice(0, maxLength[id])
}

export function contactFieldInvalid(id: ContactFieldId, value: string) {
  const trimmed = value.trim()
  if (trimmed === '') return true
  if (id === 'full-name') return !/^[\p{L}]+(?:\s+[\p{L}]+)*$/u.test(trimmed)
  if (id === 'mobile') return !/^\d{10}$/.test(trimmed)
  if (id === 'email') return !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)
  return false
}

export function contactFieldErrors(values: ContactValues): Record<ContactFieldId, boolean> {
  return {
    'full-name': contactFieldInvalid('full-name', values['full-name']),
    mobile: contactFieldInvalid('mobile', values.mobile),
    email: contactFieldInvalid('email', values.email),
    message: contactFieldInvalid('message', values.message),
  }
}
