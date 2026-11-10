import { useLayoutEffect, useState, type ReactNode } from 'react'
import { GdsBox } from '@granicus/gds-core/GdsBox'
import { GdsTypography } from '@granicus/gds-core/GdsTypography'

import { brand, draft } from '@/brand.ts'
import { photoBackground } from '@/photos.ts'
import { SiteFooter } from '@/shell/site-footer.tsx'
import { SiteHeader } from '@/shell/site-header.tsx'

export function SiteFrame({ children, pinFooter = false }: { children: ReactNode; pinFooter?: boolean }) {
  const [minHeight, setMinHeight] = useState<number>()

  useLayoutEffect(() => {
    if (!pinFooter) return
    const measure = () => {
      const scale = document.documentElement.clientWidth / draft.width
      setMinHeight(window.innerHeight / scale)
    }
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [pinFooter])

  return (
    <GdsBox
      sx={{
        minHeight,
        display: 'flex',
        flexDirection: 'column',
        bgcolor: brand.white,
        color: brand.ink,
        fontFamily: brand.sans,
      }}
    >
      <SiteHeader />
      <GdsBox component="main" sx={{ flex: pinFooter ? 1 : undefined }}>
        {children}
      </GdsBox>
      <SiteFooter />
    </GdsBox>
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
  height?: number
}) {
  return (
    <GdsBox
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
        <GdsBox sx={{ textAlign: 'center' }}>
          <GdsTypography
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
          </GdsTypography>
          {note ? (
            <GdsTypography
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
            </GdsTypography>
          ) : null}
        </GdsBox>
      ) : null}
    </GdsBox>
  )
}

export function Hero({
  title,
  note,
  image,
  titleSize = draft.heroTitle,
}: {
  title: string
  note?: string
  image: string
  titleSize?: number
}) {
  return (
    <GdsBox
      sx={{
        height: draft.hero,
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
      <GdsBox sx={{ textAlign: 'center', color: brand.cream, maxWidth: titleSize > 80 ? 1600 : 1500 }}>
        <GdsTypography
          component="h1"
          className="begur-serif"
          sx={{
            fontFamily: brand.serif,
            fontSize: titleSize,
            fontWeight: 400,
            lineHeight: titleSize > 80 ? 0.95 : 1.2,
            color: brand.cream,
          }}
        >
          {title}
        </GdsTypography>
        {note ? (
          <GdsTypography sx={{ mt: 2, fontFamily: brand.sans, fontSize: 21, color: brand.cream }}>{note}</GdsTypography>
        ) : null}
      </GdsBox>
    </GdsBox>
  )
}

export function SectionTitle({ children }: { children: string }) {
  return (
    <GdsTypography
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
    </GdsTypography>
  )
}

export function BodyCopy({ children, size = draft.body }: { children: string; size?: number }) {
  return (
    <GdsTypography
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
    </GdsTypography>
  )
}
