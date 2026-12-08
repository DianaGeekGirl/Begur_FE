import { useEffect, useRef, useState } from 'react'
import Box from '@mui/material/Box'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'

import { brand, draft, openingHeight } from '@/brand.ts'
import { photos } from '@/photos.ts'
import { SectionTitle, SiteFrame } from '@/shell/site-frame.tsx'

const why = [
  'Begur - more than a Coffee Company.',
  'It was founded to create a future where farming families prosper, forests flourish and',
  'the next generation chooses to remain connected to the land.',
]

const promises = [
  'A promise to farmers',
  'A promise to forests',
  'A promise to future generations',
  'And ultimately',
  'A promise to every customer.',
]

const pillars = [
  { label: ['Fair market', 'access'], icon: 'market' },
  { label: ['Value addition', 'at source'], icon: 'value' },
  { label: ['Sustainable', 'farming'], icon: 'farming' },
] as const

const pillarArt = {
  market: '/photos/pillar-fair-market.png',
  value: '/photos/pillar-value-addition.png',
  farming: '/photos/pillar-sustainable-farming.png',
} as const

function PillarIcon({ name }: { name: keyof typeof pillarArt }) {
  return (
    <Box
      component="img"
      src={pillarArt[name]}
      alt=""
      sx={{ width: 84, height: 84, objectFit: 'contain', bgcolor: 'transparent', display: 'block' }}
    />
  )
}

const storySlides = [photos.storyHero, photos.storyMill, photos.storyStore] as const
const imageHoldMs = 8000

function stepSlide(current: number, direction: 1 | -1) {
  return (current + direction + storySlides.length) % storySlides.length
}

function SlideArrow({ direction, onClick }: { direction: 'previous' | 'next'; onClick: () => void }) {
  const previous = direction === 'previous'
  return (
    <Box
      component="button"
      type="button"
      aria-label={previous ? 'Previous image' : 'Next image'}
      onClick={onClick}
      sx={{
        position: 'absolute',
        top: '50%',
        transform: 'translateY(-50%)',
        ...(previous ? { left: '28px' } : { right: '28px' }),
        zIndex: 2,
        width: 56,
        height: 56,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        p: 0,
        border: 'none',
        borderRadius: '50%',
        bgcolor: brand.inkTint,
        color: brand.cream,
        cursor: 'pointer',
        '&:focus-visible': { outline: `2px solid ${brand.cream}`, outlineOffset: 2 },
      }}
    >
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
        <path
          d={previous ? 'M17 6L9 14l8 8' : 'M11 6l8 8-8 8'}
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </Box>
  )
}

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

function StoryIntro() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const soundRef = useRef(true)
  const [index, setIndex] = useState(0)
  const [titleOn, setTitleOn] = useState(false)
  const [videoOn, setVideoOn] = useState(false)
  const [pan, setPan] = useState(true)
  const [sound, setSound] = useState(true)
  soundRef.current = sound

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    setPan(!reduce)
    const titleTimer = window.setTimeout(() => setTitleOn(true), reduce ? 0 : 500)
    return () => window.clearTimeout(titleTimer)
  }, [])

  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    const onEnded = () => setIndex((current) => (current === 0 ? 1 : current))
    video.addEventListener('ended', onEnded)
    return () => video.removeEventListener('ended', onEnded)
  }, [])

  useEffect(() => {
    const video = videoRef.current
    if (index !== 0) {
      setVideoOn(false)
      video?.pause()
      return
    }
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const videoTimer = window.setTimeout(() => {
      setVideoOn(true)
      if (!video) return
      video.currentTime = 0
      video.muted = !soundRef.current
      const start = video.play()
      start?.catch(() => {
        video.muted = true
        setSound(false)
        void video.play()
      })
    }, reduce ? 0 : 1000)
    return () => window.clearTimeout(videoTimer)
  }, [index])

  useEffect(() => {
    if (index === 0) return
    const timer = window.setTimeout(() => setIndex((current) => stepSlide(current, 1)), imageHoldMs)
    return () => window.clearTimeout(timer)
  }, [index])

  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    video.muted = !sound
  }, [sound])

  return (
    <Box sx={{ position: 'relative', height: openingHeight, overflow: 'hidden', bgcolor: brand.ink }}>
      <Box sx={{ position: 'absolute', top: 0, bottom: 0, left: '6.5%', right: '6.5%', overflow: 'hidden' }}>
        {storySlides.map((slide, slideIndex) => (
          <Box
            key={slide}
            component="img"
            src={slide}
            alt=""
            sx={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: 'center',
              opacity: slideIndex === 0 ? (index === 0 && !videoOn ? 1 : 0) : index === slideIndex ? 1 : 0,
              transition: 'opacity 0.8s ease',
              animation: slideIndex === 0 && pan && index === 0 ? 'story-pan 14s ease-out forwards' : 'none',
              '@keyframes story-pan': {
                from: { transform: 'scale(1.06) translate3d(-2%, 3%, 0)' },
                to: { transform: 'scale(1.12) translate3d(2%, -3%, 0)' },
              },
            }}
          />
        ))}
      </Box>
      <Box
        sx={{
          position: 'absolute',
          inset: 0,
          zIndex: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          pointerEvents: 'none',
          opacity: index === 0 && videoOn ? 1 : 0,
          transition: 'opacity 0.8s ease',
        }}
      >
        <Box
          ref={videoRef}
          component="video"
          src="/our-story.mp4"
          width={478}
          height={850}
          playsInline
          aria-label="Ripe coffee"
          sx={{
            display: 'block',
            width: 'auto',
            height: 'min(850px, calc(100vh - 168px))',
            maxWidth: '100%',
            zoom: 'calc(1 / var(--begur-zoom, 1))',
            pointerEvents: 'auto',
          }}
        />
      </Box>
      <Box
        sx={{
          position: 'absolute',
          inset: 0,
          zIndex: 2,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          pointerEvents: 'none',
        }}
      >
        <Box
          sx={{
            bgcolor: brand.inkTint,
            px: '80px',
            py: '36px',
            opacity: titleOn ? 1 : 0,
            transition: 'opacity 0.8s ease',
          }}
        >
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
            Our Story
          </Typography>
        </Box>
      </Box>
      <SlideArrow direction="previous" onClick={() => setIndex((current) => stepSlide(current, -1))} />
      <SlideArrow direction="next" onClick={() => setIndex((current) => stepSlide(current, 1))} />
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

function StoryCopy() {
  return (
    <Stack sx={{ bgcolor: brand.cream, alignItems: 'center', pt: '112px', pb: '120px', gap: '36px' }}>
      <SectionTitle>Why Begur Exists</SectionTitle>
      <Box sx={{ textAlign: 'center' }}>
        {why.map((line) => (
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
      <Typography
        className="begur-story-heading"
        sx={{
          fontFamily: brand.gothamBold,
          fontWeight: 700,
          fontSize: 26,
          color: brand.coral,
          textAlign: 'center',
        }}
      >
        Building Prosperity at Origin
      </Typography>
      <Box sx={{ display: 'flex', alignItems: 'center', width: 860 }}>
        {pillars.map((pillar, index) => (
          <Box key={pillar.icon} sx={{ display: 'flex', alignItems: 'center', flex: 1 }}>
            {index > 0 ? <Box sx={{ width: '1px', height: 104, bgcolor: brand.coral, flexShrink: 0 }} /> : null}
            <Stack sx={{ alignItems: 'center', gap: '12px', flex: 1 }}>
              <PillarIcon name={pillar.icon} />
              <Typography
                className="begur-pillar-label"
                sx={{
                  fontFamily: brand.gothamMedium,
                  fontWeight: 500,
                  fontSize: 15,
                  letterSpacing: '0.14em',
                  lineHeight: 1.35,
                  textAlign: 'center',
                  textTransform: 'uppercase',
                  color: brand.ink,
                }}
              >
                {pillar.label[0]}
                <br />
                {pillar.label[1]}
              </Typography>
            </Stack>
          </Box>
        ))}
      </Box>
      <Typography
        className="begur-story-heading"
        sx={{
          mt: '12px',
          fontFamily: brand.gothamBold,
          fontWeight: 700,
          fontSize: 26,
          color: brand.ink,
          textAlign: 'center',
        }}
      >
        Every Bean Carries A Promise
      </Typography>
      <Box sx={{ textAlign: 'center', mt: '-12px' }}>
        {promises.map((line) => (
          <Typography
            key={line}
            className="begur-section-copy"
            sx={{
              display: 'block',
              fontFamily: brand.gotham,
              fontSize: draft.body,
              fontWeight: 400,
              lineHeight: '36px',
              color: brand.ink,
            }}
          >
            {line}
          </Typography>
        ))}
      </Box>
    </Stack>
  )
}

export function StoryPage() {
  return (
    <SiteFrame>
      <StoryIntro />
      <StoryCopy />
    </SiteFrame>
  )
}
