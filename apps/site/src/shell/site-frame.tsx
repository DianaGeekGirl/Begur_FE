import { useLayoutEffect, useState, type ReactNode } from 'react'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'

import { brand, draft, openingHeight } from '@/brand.ts'
import { photoBackground } from '@/photos.ts'
import { SiteFooter } from '@/shell/site-footer.tsx'
import { SiteHeader } from '@/shell/site-header.tsx'

export function SiteFrame({ children, pinFooter = false }: { children: ReactNode; pinFooter?: boolean }) {
  const [minHeight, setMinHeight] = useState<number>()

  useLayoutEffect(() => {
    if (!pinFooter) return
    const measure = () => {
      const scale = document.documentElement.clientWidth / draft.width
      const bar = Number.parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--begur-phone-bar')) || 0
      setMinHeight((window.innerHeight - bar) / scale)
    }
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [pinFooter])

  return (
    <Box
      sx={{
        minHeight,
        display: 'flex',
        flexDirection: 'column',
        bgcolor: brand.cream,
        color: brand.ink,
        fontFamily: brand.sans,
      }}
    >
      <SiteHeader />
      <Box
        component="main"
        sx={{
          flex: pinFooter ? 1 : undefined,
          display: pinFooter ? 'flex' : undefined,
          flexDirection: pinFooter ? 'column' : undefined,
        }}
      >
        {children}
      </Box>
      <SiteFooter />
    </Box>
  )
}

export function PhotoBand({
  image,
  label,
  note,
  height = draft.hero,
}: {
  image: string
  label?: string
  note?: string
  height?: number | string
}) {
  return (
    <Box
      role="img"
      aria-label={label ?? 'Begur estate'}
      sx={{
        height,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundImage: photoBackground(image),
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        px: 4,
      }}
    >
      {label ? (
        <Box sx={{ textAlign: 'center' }}>
          <Typography
            className="begur-serif"
            sx={{
              fontFamily: brand.serif,
              color: brand.cream,
              fontSize: draft.heroTitle,
              fontWeight: 400,
              lineHeight: 1,
              textAlign: 'center',
            }}
          >
            {label}
          </Typography>
          {note ? (
            <Typography
              sx={{
                mt: '18px',
                fontFamily: brand.sans,
                fontSize: 22,
                lineHeight: 1.3,
                color: brand.cream,
                textAlign: 'center',
              }}
            >
              {note}
            </Typography>
          ) : null}
        </Box>
      ) : null}
    </Box>
  )
}

export function Hero({
  title,
  note,
  image,
  titleSize = draft.heroTitle,
  plate = false,
  plateSize = { width: 998, height: 236 },
  height = openingHeight,
}: {
  title: string
  note?: string
  image: string
  titleSize?: number
  /** Translucent ink band behind the title, as on Partner With Us. */
  plate?: boolean
  plateSize?: { width: number; height: number }
  height?: string
}) {
  return (
    <Box
      sx={{
        height,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundImage: photoBackground(image),
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        px: '80px',
        boxSizing: 'border-box',
      }}
    >
      <Box
        sx={{
          textAlign: 'center',
          color: brand.cream,
          maxWidth: plate ? undefined : titleSize > 80 ? 1600 : 1500,
          ...(plate
            ? {
                position: 'relative',
                width: plateSize.width,
                height: plateSize.height,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }
            : null),
        }}
      >
        {plate ? (
          <Box
            aria-hidden
            sx={{
              position: 'absolute',
              inset: 0,
              bgcolor: '#1d392f',
              opacity: 0.4,
              mixBlendMode: 'multiply',
            }}
          />
        ) : null}
        <Typography
          component="h1"
          className="begur-serif"
          sx={{
            fontFamily: brand.serif,
            fontSize: titleSize,
            position: 'relative',
            zIndex: 1,
            fontWeight: 400,
            lineHeight: titleSize > 80 ? 0.95 : 1.2,
            color: brand.cream,
          }}
        >
          {title}
        </Typography>
        {note ? (
          <Typography sx={{ mt: 2, fontFamily: brand.sans, fontSize: 21, color: brand.cream }}>{note}</Typography>
        ) : null}
      </Box>
    </Box>
  )
}

export function SectionTitle({ children }: { children: string }) {
  return (
    <Typography
      component="h2"
      className="begur-serif"
      sx={{
        fontFamily: brand.serif,
        color: brand.coral,
        fontSize: draft.section,
        fontWeight: 400,
        textAlign: 'center',
        lineHeight: 1.15,
      }}
    >
      {children}
    </Typography>
  )
}

export function BodyCopy({ children, size = draft.body }: { children: string; size?: number }) {
  return (
    <Typography
      sx={{
        fontFamily: brand.sans,
        fontSize: size,
        fontWeight: 400,
        textAlign: 'center',
        maxWidth: 1040,
        mx: 'auto',
        lineHeight: 1.81,
        color: brand.ink,
      }}
    >
      {children}
    </Typography>
  )
}
