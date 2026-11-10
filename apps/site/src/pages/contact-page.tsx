import { useState } from 'react'
import { GdsAlert } from '@granicus/gds-core/GdsAlert'
import { GdsButton } from '@granicus/gds-core/GdsButton'
import { GdsLink } from '@granicus/gds-core/GdsLink'
import { GdsStack } from '@granicus/gds-core/GdsStack'
import { GdsTextField } from '@granicus/gds-core/GdsTextField'
import { GdsTypography } from '@granicus/gds-core/GdsTypography'
import { InstagramIcon } from '@granicus/gds-core/InstagramIcon'
import { LinkedInIcon } from '@granicus/gds-core/LinkedInIcon'

import { brand } from '@/brand.ts'
import { photos } from '@/photos.ts'
import {
  contactFieldErrors,
  contactFieldInvalid,
  contactFields,
  emptyContactValues,
  sanitizeContactField,
  type ContactFieldId,
} from '@/pages/contact-form.ts'
import { BodyCopy, Hero, SectionTitle, SiteFrame } from '@/shell/site-frame.tsx'

export function ContactPage() {
  const [sent, setSent] = useState(false)
  const [values, setValues] = useState(emptyContactValues)
  const [errors, setErrors] = useState<Partial<Record<ContactFieldId, boolean>>>({})

  return (
    <SiteFrame>
      <Hero title="Partner With Us" image={photos.contact} />
      <GdsStack component="section" sx={{ px: '160px', pt: '96px', pb: '88px', gap: '28px', alignItems: 'center' }}>
        <SectionTitle>Who We Serve</SectionTitle>
        <BodyCopy size={24}>
          Whether you’re an importer, specialty roaster, hospitality brand, conscious customer or a retailer, Begur offers transparent sourcing, exceptional quality and meaningful impact.
        </BodyCopy>
        <GdsTypography sx={{ color: brand.coral, fontFamily: brand.sans, fontWeight: 600, fontSize: 24, mt: '12px' }}>
          Start a Conversation / request samples
        </GdsTypography>
        {sent ? (
          <GdsAlert severity="success">Thank you. We have your message and will reply from Begur.</GdsAlert>
        ) : null}
        <form
          noValidate
          aria-label="Request samples"
          onSubmit={(event) => {
            event.preventDefault()
            const next = contactFieldErrors(values)
            setErrors(next)
            if (Object.values(next).some(Boolean)) return
            setSent(true)
          }}
          style={{ width: '100%', maxWidth: 720, display: 'grid', gap: 16, marginTop: 8 }}
        >
          {contactFields.map((field) => {
            const invalid = Boolean(errors[field.id])
            return (
              <GdsStack
                key={field.id}
                direction={{ xs: 'column', sm: 'row' }}
                sx={{ alignItems: { sm: field.multiline ? 'flex-start' : 'center' }, gap: 2 }}
              >
                <label htmlFor={field.id} style={{ width: 180, paddingTop: field.multiline ? 8 : 0 }}>
                  <GdsTypography component="span" sx={{ fontFamily: brand.sans, fontSize: 24, color: invalid ? brand.coral : brand.ink }}>
                    {field.label}
                  </GdsTypography>
                </label>
                <GdsTextField
                  id={field.id}
                  name={field.id}
                  type={field.type ?? 'text'}
                  inputMode={field.id === 'mobile' ? 'numeric' : undefined}
                  autoComplete={field.id === 'email' ? 'email' : field.id === 'full-name' ? 'name' : field.id === 'mobile' ? 'tel' : undefined}
                  required
                  fullWidth
                  hiddenLabel
                  label={field.label}
                  placeholder={`${field.label} *`}
                  value={values[field.id]}
                  multiline={field.multiline}
                  minRows={field.multiline ? 4 : undefined}
                  error={invalid}
                  onFocus={() => {
                    if (contactFieldInvalid(field.id, values[field.id])) setErrors((current) => ({ ...current, [field.id]: true }))
                  }}
                  onBlur={() => {
                    setErrors((current) => ({ ...current, [field.id]: contactFieldInvalid(field.id, values[field.id]) }))
                  }}
                  onChange={(event) => {
                    const value = sanitizeContactField(field.id, event.target.value)
                    setValues((current) => ({ ...current, [field.id]: value }))
                    if (!contactFieldInvalid(field.id, value)) setErrors((current) => ({ ...current, [field.id]: false }))
                  }}
                  sx={{
                    '& .MuiOutlinedInput-root.Mui-error .MuiOutlinedInput-notchedOutline, & .MuiOutlinedInput-root.Mui-error.Mui-focused .MuiOutlinedInput-notchedOutline': {
                      borderColor: `${brand.coral} !important`,
                    },
                  }}
                />
              </GdsStack>
            )
          })}
          <GdsButton type="submit" variant="contained" sx={{ justifySelf: 'center', bgcolor: brand.ink }}>
            Send
          </GdsButton>
        </form>
        <GdsTypography sx={{ color: brand.coral, fontFamily: brand.sans, fontWeight: 600, fontSize: 24, mt: '28px' }}>Better yet, see us in person!</GdsTypography>
        <BodyCopy>Visit us 9:30am to 5:30pm, Monday - Saturday. Closed on Sundays and major holidays.</BodyCopy>
        <BodyCopy>
          Address: Begur Coffee LLP, Chenivada, Begur, Ponnampet 571216, South Kodagu Karnataka, India
        </BodyCopy>
        <BodyCopy>T: +918861023487    W: +918762348754    E: begurcoffeenquiry@begur.com</BodyCopy>
        <GdsStack direction="row" sx={{ gap: 2, alignItems: 'center' }}>
          <GdsTypography>Follow us</GdsTypography>
          <GdsLink href="https://www.instagram.com" aria-label="Instagram" target="_blank" rel="noopener noreferrer" color="inherit">
            <InstagramIcon />
          </GdsLink>
          <GdsLink href="https://www.linkedin.com" aria-label="LinkedIn" target="_blank" rel="noopener noreferrer" color="inherit">
            <LinkedInIcon />
          </GdsLink>
        </GdsStack>
      </GdsStack>
    </SiteFrame>
  )
}
