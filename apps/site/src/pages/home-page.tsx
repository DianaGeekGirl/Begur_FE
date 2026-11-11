import { Link as RouterLink } from 'react-router'
import Box from '@mui/material/Box'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'

import { brand, draft } from '@/brand.ts'
import { photoBackground, photos } from '@/photos.ts'
import { BannerLockup } from '@/shell/logo.tsx'
import { SiteFooter } from '@/shell/site-footer.tsx'
import { SiteHeader } from '@/shell/site-header.tsx'

const cards = [
  { title: 'The Land', lines: ['The', 'Land'], to: '/the-land', image: photos.homeLand },
  { title: 'The People', lines: ['The', 'People'], to: '/the-people', image: photos.homePeople },
  { title: 'Green Coffee', lines: ['Green', 'Coffee'], to: '/green-coffee', image: photos.homeGreen },
  { title: 'Yields', lines: ['Yields'], to: '/yields', image: photos.homeYields },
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
    <Box sx={{ bgcolor: brand.white, color: brand.ink, fontFamily: brand.sans }}>
      <Box
        sx={{
          height: draft.blossom,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundImage: photoBackground(photos.homeBlossom),
          backgroundSize: 'cover',
          backgroundPosition: 'center 40%',
        }}
      >
        <Box
          sx={{
            width: 495,
            height: 433,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            bgcolor: 'rgba(6, 22, 14, 0.62)',
          }}
        >
          <BannerLockup width={495} />
        </Box>
      </Box>
      <Box sx={{ height: 156, bgcolor: brand.white }} />
      <SiteHeader tall />
      <Box
        component="main"
        sx={{
          height: draft.hero,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundImage: photoBackground(photos.homeForest),
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          px: 2,
        }}
      >
        <Box sx={{ bgcolor: 'rgba(8, 28, 18, 0.9)', color: '#e7e2d6', px: '96px', py: '36px', textAlign: 'center' }}>
          <Typography
            component="h1"
            className="begur-serif"
            sx={{ fontFamily: brand.serif, fontSize: draft.homeTitle, fontWeight: 400, lineHeight: 1.05, color: '#e7e2d6' }}
          >
            Where Coffee grows in the wild.
          </Typography>
          <Typography
            className="begur-serif"
            sx={{ fontFamily: brand.serif, fontSize: draft.homeSubtitle, fontWeight: 400, lineHeight: 1.15, color: '#e7e2d6', mt: '6px' }}
          >
            From the forests of Kodagu to the world.
          </Typography>
        </Box>
      </Box>
      <Stack sx={{ pt: '116px', pb: '80px', gap: '72px', alignItems: 'center', bgcolor: brand.cream }}>
        <Typography
          component="h2"
          className="begur-manifesto"
          sx={{ m: 0, fontFamily: brand.serif, color: '#a34545', fontSize: draft.section, fontWeight: 700, lineHeight: 1 }}
        >
          Manifesto
        </Typography>
        <Stack sx={{ gap: 0, alignItems: 'center' }}>
          {manifesto.map((line) => (
            <Typography
              key={line}
              className="begur-manifesto-copy"
              sx={{ m: 0, fontFamily: 'Montserrat, sans-serif', fontSize: draft.body, fontWeight: 400, lineHeight: '42px', color: brand.ink, textAlign: 'center' }}
            >
              {line}
            </Typography>
          ))}
        </Stack>
      </Stack>
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: `${draft.cardWidth}px ${draft.cardWidth}px`,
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
              height: draft.cardHeight,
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
            <Typography
              className="begur-serif"
              sx={{
                fontFamily: brand.serif,
                fontSize: draft.cardTitle,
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
          </RouterLink>
        ))}
      </Box>
      <SiteFooter />
    </Box>
  )
}
