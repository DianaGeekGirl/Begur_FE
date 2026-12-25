import { useEffect, useRef, useState } from 'react'
import Alert from '@mui/material/Alert'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Link from '@mui/material/Link'
import Stack from '@mui/material/Stack'
import MenuItem from '@mui/material/MenuItem'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'

import { brand, draft, openingHeight } from '@/brand.ts'
import {
  contactFieldErrors,
  contactFieldInvalid,
  contactFields,
  countryCodes,
  defaultCountryCode,
  emptyContactValues,
  sanitizeContactField,
  type ContactFieldId,
} from '@/pages/contact-form.ts'
import { SiteFrame } from '@/shell/site-frame.tsx'

const titlePlate = { width: 998, height: 236 } as const

function PartnerHero() {
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    video.muted = true
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    void video.play()
  }, [])

  return (
    <Box sx={{ position: 'relative', height: `calc(${openingHeight} - 220px)`, overflow: 'hidden', bgcolor: brand.ink, containerType: 'size' }}>
      <Box
        ref={videoRef}
        component="video"
        src="/partner.mp4"
        width={4096}
        height={1962}
        autoPlay
        muted
        loop
        playsInline
        aria-label="Begur mill"
        sx={{
          position: 'absolute',
          // The file is 4096×1962 with a 740px black band on each side. Scale the picture to cover and clip those bands.
          left: '50%',
          top: '50%',
          width: `max(${(4096 / 2616) * 100}cqw, ${(4096 / 1962) * 100}cqh)`,
          height: 'auto',
          maxWidth: 'none',
          transform: 'translate(-50%, -50%)',
        }}
      />
      <Box
        sx={{
          position: 'absolute',
          left: '50%',
          top: '50%',
          transform: 'translate(-50%, -50%)',
          width: titlePlate.width,
          height: titlePlate.height,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Box aria-hidden sx={{ position: 'absolute', inset: 0, bgcolor: '#1d392f', opacity: 0.4, mixBlendMode: 'multiply' }} />
        <Typography
          component="h1"
          className="begur-serif"
          sx={{
            position: 'relative',
            zIndex: 1,
            fontFamily: brand.serif,
            fontSize: draft.heroTitle,
            fontWeight: 400,
            lineHeight: 0.95,
            color: brand.cream,
            textAlign: 'center',
          }}
        >
          Partner With Us
        </Typography>
      </Box>
    </Box>
  )
}

/** Placeholder profiles. Replace when the real pages are ready. */
const instagramUrl = 'https://www.instagram.com'
const linkedinUrl = 'https://www.linkedin.com'

export function ContactPage() {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  const [sent, setSent] = useState(false)
  const [values, setValues] = useState(emptyContactValues)
  const [countryCode, setCountryCode] = useState(defaultCountryCode)
  const [errors, setErrors] = useState<Partial<Record<ContactFieldId, boolean>>>({})

  return (
    <SiteFrame>
      <PartnerHero />
      <Stack component="section" sx={{ px: '160px', pt: '152px', pb: '88px', alignItems: 'center' }}>
        <Typography component="h2" className="begur-serve-title" sx={{ fontSize: 48, lineHeight: '48px', color: brand.coral, textAlign: 'center' }}>
          Who We Serve
        </Typography>
        <Typography className="begur-visit" sx={{ fontSize: 24, lineHeight: '38px', color: brand.ink, textAlign: 'center', mt: '63px' }}>
          Whether you’re an importer, specialty roaster, hospitality brand, conscious customer
        </Typography>
        <Typography className="begur-visit" sx={{ fontSize: 24, lineHeight: '38px', color: brand.ink, textAlign: 'center' }}>
          or a retailer, Begur offers transparent sourcing, exceptional quality and meaningful impact.
        </Typography>
        <Typography
          className="begur-visit-medium"
          sx={{ width: '100%', maxWidth: 720, fontSize: 24, lineHeight: '38px', color: brand.coral, textAlign: 'left', mt: '57px' }}
        >
          Start a Conversation / request samples
        </Typography>
        {sent ? (
          <Alert severity="success">Thank you. We have your message and will reply from Begur.</Alert>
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
          style={{ width: '100%', maxWidth: 720, display: 'grid', gap: 16, marginTop: 40 }}
        >
          {contactFields.map((field) => {
            const invalid = Boolean(errors[field.id])
            return (
              <Stack
                key={field.id}
                direction="row"
                sx={{ alignItems: field.multiline ? 'flex-start' : 'center', gap: 2 }}
              >
                <label htmlFor={field.id} style={{ width: 180, flex: '0 0 180px', paddingTop: field.multiline ? 8 : 0 }}>
                  <Typography component="span" sx={{ fontFamily: brand.sans, fontSize: 24, color: invalid ? brand.coral : brand.ink }}>
                    {field.label}
                  </Typography>
                </label>
                {field.id === 'mobile' ? (
                  <Stack direction="row" sx={{ flex: 1, gap: 1, alignItems: 'center' }}>
                    <TextField
                      select
                      id="country-code"
                      name="country-code"
                      required
                      hiddenLabel
                      label="Country code"
                      value={countryCode}
                      onChange={(event) => setCountryCode(event.target.value)}
                      slotProps={{
                        select: { renderValue: (selected) => selected as string },
                      }}
                      sx={{
                        width: 112,
                        flexShrink: 0,
                        '& .MuiInputLabel-root': {
                          position: 'absolute',
                          width: 1,
                          height: 1,
                          overflow: 'hidden',
                          clip: 'rect(0 0 0 0)',
                        },
                      }}
                    >
                      {countryCodes.map((country) => (
                        <MenuItem key={country.code} value={country.code}>
                          {country.name} {country.code}
                        </MenuItem>
                      ))}
                    </TextField>
                    <TextField
                      id={field.id}
                      name={field.id}
                      inputMode="numeric"
                      autoComplete="tel-national"
                      required
                      fullWidth
                      hiddenLabel
                      label={field.label}
                      placeholder="Mobile No. *"
                      slotProps={{ htmlInput: { maxLength: 10, pattern: '[0-9]{10}' } }}
                      value={values.mobile}
                      error={invalid}
                      onFocus={() => {
                        if (contactFieldInvalid('mobile', values.mobile)) setErrors((current) => ({ ...current, mobile: true }))
                      }}
                      onBlur={() => {
                        setErrors((current) => ({ ...current, mobile: contactFieldInvalid('mobile', values.mobile) }))
                      }}
                      onChange={(event) => {
                        const value = sanitizeContactField('mobile', event.target.value)
                        setValues((current) => ({ ...current, mobile: value }))
                        if (!contactFieldInvalid('mobile', value)) setErrors((current) => ({ ...current, mobile: false }))
                      }}
                      sx={{
                        '& .MuiOutlinedInput-root.Mui-error .MuiOutlinedInput-notchedOutline, & .MuiOutlinedInput-root.Mui-error.Mui-focused .MuiOutlinedInput-notchedOutline': {
                          borderColor: `${brand.coral} !important`,
                        },
                      }}
                    />
                  </Stack>
                ) : (
                  <TextField
                    id={field.id}
                    name={field.id}
                    type={field.type ?? 'text'}
                    autoComplete={field.id === 'email' ? 'email' : field.id === 'full-name' ? 'name' : undefined}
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
                )}
              </Stack>
            )
          })}
          <Button type="submit" variant="contained" sx={{ justifySelf: 'center', bgcolor: brand.ink }}>
            Send
          </Button>
        </form>
        <Stack sx={{ alignItems: 'center', textAlign: 'center', mt: '48px' }}>
          <Typography className="begur-visit-strong" sx={{ fontSize: 24, lineHeight: '38px', color: brand.coral }}>
            Better yet, see us in person!
          </Typography>
          <Typography className="begur-visit" sx={{ fontSize: 24, lineHeight: '38px', color: brand.ink }}>
            Visit us 9:30am to 5:30pm, Monday - Saturday
          </Typography>
          <Typography className="begur-visit" sx={{ fontSize: 24, lineHeight: '38px', color: brand.ink }}>
            Closed on Sundays and major holidays.
          </Typography>
          <Typography className="begur-visit" sx={{ fontSize: 24, lineHeight: '38px', color: brand.ink, mt: '35px' }}>
            <Box component="span" className="begur-visit-strong" sx={{ color: brand.coral }}>
              Address:
            </Box>{' '}
            Begur Coffee LLP, Chenivada, Begur, Ponnampet 571216,
          </Typography>
          <Typography className="begur-visit" sx={{ fontSize: 24, lineHeight: '38px', color: brand.ink }}>
            South Kodagu Karnataka, India
          </Typography>
          <Typography className="begur-visit" sx={{ fontSize: 24, lineHeight: '38px', color: brand.ink, mt: '35px' }}>
            <Box component="span" className="begur-visit-strong" sx={{ color: brand.coral }}>
              T:
            </Box>{' '}
            +918861023487
            <Box component="span" className="begur-visit-strong" sx={{ color: brand.coral, ml: '40px' }}>
              W:
            </Box>{' '}
            +918762348754
            <Box component="span" className="begur-visit-strong" sx={{ color: brand.coral, ml: '40px' }}>
              E:
            </Box>{' '}
            begurcoffeenquiry@begur.com
          </Typography>
          <Typography className="begur-visit" sx={{ fontSize: 24, lineHeight: '38px', color: brand.ink, mt: '38px' }}>
            Follow us :{' '}
            <Link className="begur-visit" href={instagramUrl} target="_blank" rel="noopener noreferrer" underline="none" sx={{ color: 'inherit' }}>
              insta
            </Link>
            {' | '}
            <Link className="begur-visit" href={linkedinUrl} target="_blank" rel="noopener noreferrer" underline="none" sx={{ color: 'inherit' }}>
              linkedin
            </Link>
          </Typography>
        </Stack>
      </Stack>
    </SiteFrame>
  )
}
