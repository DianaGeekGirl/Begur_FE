import { useEffect, useRef } from 'react'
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

function PeopleHero() {
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    video.muted = true
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    void video.play().catch(() => undefined)
  }, [])

  return (
    <Box sx={{ position: 'relative', height: `calc(${openingHeight} - 200px)`, overflow: 'hidden' }}>
      <Box
        ref={videoRef}
        component="video"
        src="/people.mp4"
        autoPlay
        muted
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
