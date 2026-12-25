import { useEffect, useRef, useState } from 'react'
import { Link as RouterLink } from 'react-router'
import Box from '@mui/material/Box'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'

import { brand, draft } from '@/brand.ts'
import { photos } from '@/photos.ts'
import { SiteFooter } from '@/shell/site-footer.tsx'
import { SiteHeader } from '@/shell/site-header.tsx'

const veil = brand.inkTint
const logoPlate = { width: 495, height: 433 }
const linePlate = { width: 1280, height: 224 }

function fade(time: number, start: number, end: number) {
  const t = Math.min(1, Math.max(0, (time - start) / (end - start)))
  return t * t * (3 - 2 * t)
}

function mix(from: number, to: number, amount: number) {
  return from + (to - from) * amount
}

function HeroFilm() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [time, setTime] = useState(0)

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (motion.matches) {
      setTime(90)
      return
    }
    let frame = 0
    const tick = () => {
      const video = videoRef.current
      if (video) setTime(video.currentTime)
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [])

  const begur = fade(time, 0.45, 1.15)
  const coffee = fade(time, 1.35, 2.05)
  const logo = 1 - fade(time, 45, 45.9)
  const widen = fade(time, 45.2, 46.5)
  const line = fade(time, 46.25, 47.25)

  return (
    <Box sx={{ position: 'relative', height: '100%', overflow: 'hidden' }}>
      <Box
        ref={videoRef}
        component="video"
        src="/estate-hd.mp4"
        autoPlay
        muted
        loop
        playsInline
        aria-label="Begur estate"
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
        <Box
          sx={{
            position: 'relative',
            width: mix(logoPlate.width, linePlate.width, widen),
            height: mix(logoPlate.height, linePlate.height, widen),
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            bgcolor: veil,
            opacity: fade(time, 0.05, 0.45),
          }}
        >
          <Box
            role="img"
            aria-label="Begur Coffee LLP"
            sx={{
              position: 'relative',
              width: 460,
              height: (460 * 942) / 1024,
              opacity: logo,
              display: logo < 0.04 ? 'none' : 'block',
            }}
          >
            <Box component="img" alt="" src="/logo-off-white.png" sx={logoSlice('inset(18% 0 40% 0)', 1)} />
            <Box component="img" alt="" src="/logo-off-white.png" sx={logoSlice('inset(60% 0 27% 0)', begur)} />
            <Box component="img" alt="" src="/logo-off-white.png" sx={logoSlice('inset(73% 0 21% 0)', coffee)} />
          </Box>
          <Stack
            sx={{
              position: 'absolute',
              width: linePlate.width,
              px: '96px',
              alignItems: 'center',
              textAlign: 'center',
              opacity: line,
              visibility: line < 0.04 ? 'hidden' : 'visible',
            }}
          >
            <Typography
              component="h1"
              className="begur-serif"
              sx={{
                m: 0,
                fontFamily: brand.serif,
                fontWeight: 400,
                fontSize: draft.homeTitle,
                lineHeight: 1.05,
                color: brand.cream,
              }}
            >
              Where Coffee grows in the wild.
            </Typography>
            <Typography
              className="begur-serif"
              sx={{
                m: 0,
                mt: '14px',
                fontFamily: brand.serif,
                fontWeight: 400,
                fontSize: draft.homeSubtitle,
                lineHeight: 1.15,
                color: brand.cream,
              }}
            >
              From the forests of Kodagu to the world.
            </Typography>
          </Stack>
        </Box>
      </Box>
    </Box>
  )
}

function logoSlice(clipPath: string, opacity: number) {
  return {
    position: 'absolute',
    inset: 0,
    width: '100%',
    height: '100%',
    objectFit: 'contain',
    clipPath,
    opacity,
  } as const
}

const cards = [
  { title: 'The Land', lines: ['The', 'Land'], to: '/the-land', image: photos.homeLand, plate: true, multiply: false, plateWidth: 620 },
  { title: 'The People', lines: ['The', 'People'], to: '/the-people', image: photos.homePeople, plate: true, multiply: false, plateWidth: 620 },
  { title: 'Green Coffee', lines: ['Green', 'Coffee'], to: '/green-coffee', image: photos.homeGreen, plate: true, multiply: false, plateWidth: 620 },
  { title: 'Yields', lines: ['Yields'], to: '/yields', image: photos.homeYields, plate: true, multiply: true, plateWidth: 553 },
] as const

const manifesto = [
  'We believe forests are worth more standing than fallen.',
  'We believe communities deserve to prosper where coffee begins.',
  'We believe heritage should be carried forward, not left behind.',
  'We believe every harvest is an opportunity to restore, rather than extract.',
  'We believe the finest coffees are grown not only with skill,',
  'but with patience, respect and care.',
  'And we believe that when the world experiences coffee from Kodagu,',
  'it should also experience the values that have shaped it for generations.',
]

export function HomePage() {
  return (
    <Box sx={{ bgcolor: brand.cream, color: brand.ink, fontFamily: brand.sans }}>
      <Box sx={{ height: 'var(--begur-screen, 1080px)', display: 'flex', flexDirection: 'column' }}>
        <SiteHeader />
        <Box component="main" sx={{ flex: 1, minHeight: 0 }}>
          <HeroFilm />
        </Box>
      </Box>
      <Stack sx={{ pt: '116px', pb: '80px', gap: '72px', alignItems: 'center', bgcolor: brand.cream }}>
        <Typography
          component="h2"
          className="begur-manifesto"
          sx={{ m: 0, fontFamily: brand.serif, color: brand.coral, fontSize: draft.section, fontWeight: 700, lineHeight: 1 }}
        >
          Manifesto
        </Typography>
        <Stack sx={{ gap: 0, alignItems: 'center' }}>
          {manifesto.map((line) => (
            <Typography
              key={line}
              className="begur-manifesto-copy"
              sx={{ m: 0, fontFamily: brand.gotham, fontSize: draft.body, fontWeight: 400, lineHeight: '42px', color: brand.ink, textAlign: 'center' }}
            >
              {line}
            </Typography>
          ))}
        </Stack>
      </Stack>
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: `repeat(var(--begur-card-cols, 2), calc(${draft.cardWidth}px * var(--begur-card-scale, 1)))`,
          columnGap: `${draft.cardGapX}px`,
          rowGap: `${draft.cardGapY}px`,
          justifyContent: 'center',
          bgcolor: brand.cream,
          pb: '120px',
        }}
      >
        {cards.map((card) => (
          <RouterLink
            key={card.to}
            to={card.to}
            aria-label={card.title}
            style={{
              width: `calc(${draft.cardWidth}px * var(--begur-card-scale, 1))`,
              height: `calc(${draft.cardHeight}px * var(--begur-card-scale, 1))`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: brand.cream,
              textDecoration: 'none',
              backgroundImage: `url(${card.image})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          >
            <Box
              sx={{
                position: 'relative',
                width: card.plate ? `calc(${card.plateWidth}px * var(--begur-card-scale, 1))` : 'auto',
                minHeight: `calc(${card.multiply ? 236 : card.plate ? 280 : 0}px * var(--begur-card-scale, 1))`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                bgcolor: card.plate && !card.multiply ? veil : 'transparent',
                px: card.plate ? 'calc(40px * var(--begur-card-scale, 1))' : 0,
                py: card.plate ? 'calc(28px * var(--begur-card-scale, 1))' : 0,
              }}
            >
              {card.multiply ? (
                <Box aria-hidden sx={{ position: 'absolute', inset: 0, bgcolor: '#1d392f', opacity: 0.4, mixBlendMode: 'multiply' }} />
              ) : null}
              <Typography
                className="begur-serif"
                sx={{
                  position: 'relative',
                  zIndex: 1,
                  fontFamily: brand.serif,
                  fontSize: `calc(${draft.cardTitle}px * var(--begur-card-scale, 1))`,
                  fontWeight: 400,
                  lineHeight: 0.95,
                  textAlign: 'center',
                  color: brand.cream,
                }}
              >
                {card.lines.map((line) => (
                  <span key={line} style={{ display: 'block' }}>
                    {line}
                  </span>
                ))}
              </Typography>
            </Box>
          </RouterLink>
        ))}
      </Box>
      <SiteFooter />
    </Box>
  )
}
