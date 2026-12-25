import { useEffect, useRef, useState } from 'react'
import Box from '@mui/material/Box'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'

import { brand, draft, openingHeight } from '@/brand.ts'
import { SiteFrame } from '@/shell/site-frame.tsx'

const titlePlate = { width: 824, height: 236 } as const

function SoundIcon({ on }: { on: boolean }) {
  return (
    <svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true">
      <path d="M5 14h5l8-6v20l-8-6H5V14Z" fill={brand.cream} />
      {on ? (
        <path d="M22 12c2.2 2.2 2.2 9.8 0 12M26 8.5c4 4 4 15 0 19" stroke={brand.cream} strokeWidth="2" strokeLinecap="round" />
      ) : (
        <path d="M22 13l9 10M31 13l-9 10" stroke={brand.cream} strokeWidth="2" strokeLinecap="round" />
      )}
    </svg>
  )
}

function GreenCoffeeHero() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [sound, setSound] = useState(true)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    video.muted = !sound
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const start = video.play()
    start?.catch(() => {
      video.muted = true
      setSound(false)
      void video.play()
    })
  }, [sound])

  return (
    <Box sx={{ position: 'relative', height: `calc(${openingHeight} - 250px)`, overflow: 'hidden' }}>
      <Box
        ref={videoRef}
        component="video"
        src="/green-coffee.mp4"
        width={4096}
        height={1962}
        autoPlay
        loop
        playsInline
        aria-label="Green coffee"
        sx={{
          position: 'absolute',
          // The file is 4096×1962 with a 228px black band on the top and bottom.
          // Scale to the picture and let the opening clip those bands.
          top: `${(-228 / 1506) * 100}%`,
          left: '50%',
          height: `${(1962 / 1506) * 100}%`,
          width: 'auto',
          maxWidth: 'none',
          transform: 'translateX(-50%)',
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
            fontSize: draft.heroTitle,
            lineHeight: 0.95,
            color: brand.cream,
            textAlign: 'center',
          }}
        >
          Green Coffee
        </Typography>
      </Box>
      <Box
        component="button"
        type="button"
        aria-label={sound ? 'Turn sound off' : 'Turn sound on'}
        aria-pressed={sound}
        onClick={() => setSound((on) => !on)}
        sx={{
          position: 'absolute',
          right: '28px',
          bottom: '28px',
          zIndex: 2,
          width: 44,
          height: 44,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          border: 'none',
          p: 0,
          bgcolor: 'transparent',
          cursor: 'pointer',
          filter: 'drop-shadow(0 1px 2px rgba(29, 57, 47, 0.55))',
        }}
      >
        <SoundIcon on={sound} />
      </Box>
    </Box>
  )
}

const groups = [
  [
    'Our green coffee Robusta beans grown largely in Coorg, sourced for buyers who value origin,',
    'quality and traceability. Offered in their unroasted form, they provide the foundation for roasters to',
    'develop a profile suited to their own craft while preserving the distinctive character of the region.',
  ],
  [
    'Export-grade Robusta sourced directly from carefully selected farms across Kodagu.',
    'Every shipment represents fairer market access, stronger rural employment and healthier forests.',
  ],
  [
    'Kodagu’s altitude, rainfall, soils and biodiversity create ideal conditions for exceptional Robusta.',
    'Available in commercial grades and traceable specialty lots.',
  ],
] as const

export function GreenCoffeePage() {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <SiteFrame>
      <GreenCoffeeHero />
      <Stack sx={{ alignItems: 'center', pt: '80px', pb: '120px' }}>
        <Typography
          component="h2"
          className="begur-serif"
          sx={{ fontSize: 48, lineHeight: '57px', color: brand.coral, textAlign: 'center' }}
        >
          Coffee is what we Export
          <br />
          Hope is what we Grow
        </Typography>
        {groups.map((lines, index) => (
          <Box key={lines[0]} sx={{ textAlign: 'center', mt: index === 0 ? '56px' : '38px' }}>
            {lines.map((line) => (
              <Typography
                key={line}
                className="begur-section-copy"
                sx={{ display: 'block', fontSize: 21, lineHeight: '38px', color: brand.ink }}
              >
                {line}
              </Typography>
            ))}
          </Box>
        ))}
        <Typography
          component="h2"
          className="begur-serif"
          sx={{ mt: '174px', fontSize: 48, lineHeight: '57px', color: brand.coral, textAlign: 'center' }}
        >
          Our Certifications
        </Typography>
        <Box
          component="img"
          src="/photos/green-certifications.png?v=2"
          alt="EUDR, Rainforest Alliance, 4C, and India Organic certifications"
          sx={{ mt: '-40px', width: 1380, height: 'auto', display: 'block' }}
        />
      </Stack>
    </SiteFrame>
  )
}
