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
