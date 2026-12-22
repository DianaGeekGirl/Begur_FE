import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'

import { brand } from '@/brand.ts'
import { SiteFrame } from '@/shell/site-frame.tsx'

/** Photo band on the 1920×1989 Yields artboards, under the header. */
const heroHeight = 709

/** Same translucent ink band as Partner With Us, sized to these one-line titles. */
const titlePlate = { width: 998, height: 210 } as const

export function ComingSoonPage({
  title,
  image,
  alt,
  caption,
  focus = 'center',
}: {
  title: string
  image: string
  alt: string
  /** Where "*Creative representation" sits on the photograph. */
  caption?: 'top' | 'bottom'
  focus?: string
}) {
  return (
    <SiteFrame>
      <Box sx={{ position: 'relative', height: heroHeight, overflow: 'hidden' }}>
        <Box
          component="img"
          src={image}
          alt={alt}
          sx={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: focus,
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
            sx={{ position: 'relative', zIndex: 1, fontSize: 122, lineHeight: 1, color: brand.cream, textAlign: 'center' }}
          >
            {title}
          </Typography>
        </Box>
        {caption ? (
          <Typography
            className="begur-keepers-copy"
            sx={{
              position: 'absolute',
              color: brand.ink,
              fontSize: 26,
              lineHeight: '32px',
              ...(caption === 'top'
                ? { top: 48, left: 51 }
                : { bottom: 78, left: 0, right: 0, textAlign: 'center' }),
            }}
          >
            *Creative representation
          </Typography>
        ) : null}
      </Box>
      <Typography
        component="h2"
        className="begur-serve-title"
        sx={{ pt: '180px', pb: '560px', fontSize: 126, lineHeight: '126px', color: brand.coral, textAlign: 'center' }}
      >
        Coming Soon....
      </Typography>
    </SiteFrame>
  )
}
