import { useEffect, useRef, useState } from 'react'
import Box from '@mui/material/Box'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'

import { brand, draft, openingHeight } from '@/brand.ts'
import { SectionTitle, SiteFrame } from '@/shell/site-frame.tsx'

const region = [
  ['A Living Forest. A Living Tradition.', "Kodagu is one of the world's richest biodiversity hotspots."],
  [
    'Coffee grows beneath native trees alongside wildlife, birds and dense forests',
    'that shape every harvest. Towering Silver Oak, wild pepper vines, cardamom and native',
    "trees create one of the world's most remarkable shade-grown coffee ecosystems.",
  ],
  [
    'Elephants roam these forests. Hornbills nest overhead.',
    'More than a hundred bird species thrive here. Coffee is simply another resident of this',
    'extraordinary landscape. It borrows its character from everything around it.',
  ],
]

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

function LandIntro() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [sound, setSound] = useState(true)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    video.muted = !sound
    const start = video.play()
    if (!start) return
    start.catch(() => {
      video.muted = true
      setSound(false)
      video.play()
    })
  }, [sound])

  return (
    <Box sx={{ position: 'relative', height: `calc(${openingHeight} - 190px)`, overflow: 'hidden', bgcolor: brand.ink }}>
      <Box
        ref={videoRef}
        component="video"
        src="/the-land.mp4"
        autoPlay
        loop
        playsInline
        aria-label="The Land"
        sx={{ display: 'block', width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center' }}
      />
      <Box
        sx={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          pointerEvents: 'none',
        }}
      >
        <Box sx={{ bgcolor: brand.inkTint, px: '80px', py: '36px' }}>
          <Typography
            component="h1"
            className="begur-serif"
            sx={{
              m: 0,
              fontFamily: brand.serif,
              color: brand.cream,
              fontSize: draft.heroTitle,
              fontWeight: 400,
              lineHeight: 1,
              textAlign: 'center',
            }}
          >
            The Land
          </Typography>
        </Box>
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

function Region() {
  return (
    <Stack sx={{ bgcolor: brand.cream, alignItems: 'center', pt: '112px', pb: '120px', gap: '40px' }}>
      <SectionTitle>A Region Like No Other</SectionTitle>
      {region.map((lines) => (
        <Box key={lines[0]} sx={{ textAlign: 'center' }}>
          {lines.map((line) => (
            <Typography
              key={line}
              className="begur-section-copy"
              sx={{
                display: 'block',
                fontFamily: brand.gotham,
                fontSize: draft.body,
                fontWeight: 400,
                lineHeight: '38px',
                color: brand.ink,
              }}
            >
              {line}
            </Typography>
          ))}
        </Box>
      ))}
    </Stack>
  )
}

export function LandPage() {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <SiteFrame>
      <LandIntro />
      <Region />
    </SiteFrame>
  )
}
