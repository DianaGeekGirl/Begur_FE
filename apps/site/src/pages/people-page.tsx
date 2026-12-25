import { useEffect, useRef, useState } from 'react'
import Box from '@mui/material/Box'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'

import { brand, openingHeight } from '@/brand.ts'
import { SiteFrame } from '@/shell/site-frame.tsx'

/** Plate from the people page 72-03.png: #1d392f at 40%, multiplied over the picture. */
const titlePlate = { width: 656, height: 236 } as const

const paragraphs: ReadonlyArray<{ lines: readonly string[]; strong?: boolean }> = [
  {
    lines: ['Not every coffee farmer leaves behind a legacy.', 'Kodava families do.'],
  },
  {
    lines: [
      'For generations they have cultivated coffee with a philosophy that',
      'modern agriculture is only now beginning to understand.',
    ],
  },
  {
    lines: [
      'Healthy forests create healthy farms.',
      'Healthy farms create healthy communities.',
      'Healthy communities create extraordinary coffee.',
    ],
    strong: true,
  },
  {
    lines: [
      'Today, fourth and fifth generation farmers continue this quiet tradition.',
      'Their greatest inheritance is not the land itself.',
      'It is knowing how to care for the land & the wisdom to protect it.',
    ],
  },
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

function PeopleHero() {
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
    <Box sx={{ position: 'relative', height: `calc(${openingHeight} - 200px)`, overflow: 'hidden' }}>
      <Box
        ref={videoRef}
        component="video"
        src="/people.mp4"
        autoPlay
        loop
        playsInline
        aria-label="The people of Begur"
        sx={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center' }}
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
          className="begur-serve-title"
          sx={{ position: 'relative', zIndex: 1, fontSize: 122, lineHeight: 1, color: brand.cream, textAlign: 'center' }}
        >
          The People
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

function Keepers() {
  return (
    <Stack sx={{ alignItems: 'center', pt: '131px', pb: '120px' }}>
      <Typography
        component="h2"
        className="begur-serve-title"
        sx={{ fontSize: 48, lineHeight: '48px', color: brand.coral, textAlign: 'center' }}
      >
        The Keepers Of The Land
      </Typography>
      {paragraphs.map((paragraph, index) => (
        <Box key={paragraph.lines[0]} sx={{ textAlign: 'center', mt: index === 0 ? '45px' : '38px' }}>
          {paragraph.lines.map((line) => (
            <Typography
              key={line}
              className={paragraph.strong ? 'begur-visit-medium' : 'begur-keepers-copy'}
              sx={{ display: 'block', fontSize: 21, lineHeight: '38px', color: brand.ink }}
            >
              {line}
            </Typography>
          ))}
        </Box>
      ))}
    </Stack>
  )
}

export function PeoplePage() {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <SiteFrame pinFooter>
      <PeopleHero />
      <Keepers />
    </SiteFrame>
  )
}
