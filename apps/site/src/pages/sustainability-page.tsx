import { useEffect, useRef, useState } from 'react'
import Box from '@mui/material/Box'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'

import { brand, draft, openingHeight } from '@/brand.ts'
import { SectionTitle, SiteFrame } from '@/shell/site-frame.tsx'

/** Quote plate from sustainablity-02.png. */
const quotePlate = {
  width: 1206,
  height: 250,
} as const

const quote = [
  '"We don\'t inherit forests from previous generations.',
  'We borrow them from the generations',
  'that will one day harvest beneath their shade."',
]

/** Line art from sustainablity-03, 04 and 05, in that order. Each file is the full plate with one line in place. */
const quoteLines = ['/photos/quote-line-1.png', '/photos/quote-line-2.png', '/photos/quote-line-3.png'] as const

const intro = [
  'Long before sustainability became a global movement, it was simply the way coffee was grown in Kodagu.',
  'At Begur, we continue this legacy by partnering with farmers who cultivate coffee in harmony with forests,',
  'wildlife and local communities. Guided by internationally recognised standards such as',
  'Rainforest Alliance and 4C, we combine responsible farming with transparent sourcing to protect both',
  'people and the landscape. Sustainability is not a programme, it is the foundation of every harvest.',
]

const points = [
  {
    title: 'Rainforest Alliance & 4C',
    copy: 'Our partner farms follow globally recognised sustainability standards that promote responsible agriculture, biodiversity conservation and ethical livelihoods. These certifications reinforce our commitment to transparency, environmental stewardship and continuous improvement across the coffee value chain.',
  },
  {
    title: 'Forest & Wildlife',
    copy: 'Nestled within the Western Ghats, our shade-grown coffee thrives beneath a canopy of native trees in one of the world’s richest biodiversity hotspots. This living forest provides habitat for elephants, over 109 bird species and countless forms of wildlife, proving that exceptional coffee and thriving ecosystems can coexist.',
  },
  {
    title: 'Water & Soil',
    copy: 'Healthy coffee begins with healthy land. By protecting soil health and managing water responsibly, our farmers preserve the natural resources that sustain every harvest, ensuring productive farms for generations to come.',
  },
  {
    title: 'Community',
    copy: 'Sustainability begins with people. Through direct sourcing, local value addition and long-term partnerships, we create opportunities that strengthen farming families, empower women and help preserve the cultural heritage of Kodagu.',
  },
] as const

const lineDelay = 900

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

function QuoteBand() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [shown, setShown] = useState(0)
  const [sound, setSound] = useState(true)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    video.muted = !sound
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) return
    const start = video.play()
    start?.catch(() => {
      video.muted = true
      setSound(false)
      void video.play()
    })
  }, [sound])

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) {
      setShown(quoteLines.length)
      return
    }
    const timers = quoteLines.map((_, index) => window.setTimeout(() => setShown(index + 1), lineDelay * (index + 1)))
    return () => timers.forEach(window.clearTimeout)
  }, [])

  return (
    <Box
      sx={{
        position: 'relative',
        height: `calc(${openingHeight} - 190px)`,
        overflow: 'hidden',
      }}
    >
      <Box
        ref={videoRef}
        component="video"
        src="/sustainability.mp4?v=2"
        autoPlay
        loop
        playsInline
        aria-label="Begur estate"
        sx={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: 'center',
        }}
      />
      <Box
        sx={{
          position: 'absolute',
          left: '50%',
          top: '50%',
          transform: 'translate(-50%, -50%)',
          width: quotePlate.width,
          height: quotePlate.height,
          bgcolor: 'rgba(29, 57, 47, 0.65)',
        }}
        role="img"
        aria-label={quote.join(' ')}
      >
        {quoteLines.map((src, index) => (
          <Box
            key={src}
            component="img"
            src={src}
            alt=""
            sx={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              maxWidth: 'none',
              opacity: index < shown ? 1 : 0,
              transition: 'opacity 0.6s ease',
            }}
          />
        ))}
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

export function SustainabilityPage() {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <SiteFrame>
      <QuoteBand />
      <Stack sx={{ bgcolor: brand.cream, alignItems: 'center', pt: '112px', pb: '120px' }}>
        <SectionTitle>Stewardship, Not Just Sustainability</SectionTitle>
        <Box sx={{ textAlign: 'center', mt: '56px' }}>
          {intro.map((line) => (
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
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            columnGap: '80px',
            rowGap: '38px',
            width: 1472,
            mt: '151px',
            textAlign: 'left',
          }}
        >
          {points.map((point) => (
            <Stack key={point.title} sx={{ gap: 0 }}>
              <Typography
                className="begur-story-heading"
                sx={{ fontFamily: brand.gothamBold, fontWeight: 700, fontSize: 21, lineHeight: '38px', color: brand.ink }}
              >
                {point.title}
              </Typography>
              <Typography
                className="begur-section-copy"
                sx={{ fontFamily: brand.gotham, fontSize: 21, lineHeight: '38px', color: brand.ink }}
              >
                {point.copy}
              </Typography>
            </Stack>
          ))}
        </Box>
      </Stack>
    </SiteFrame>
  )
}
