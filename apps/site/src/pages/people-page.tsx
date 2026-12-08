import Box from '@mui/material/Box'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'

import { brand, draft, openingHeight } from '@/brand.ts'
import { photoBackground, photos } from '@/photos.ts'
import { PhotoBand, SectionTitle, SiteFrame } from '@/shell/site-frame.tsx'

const shotNotes = [
  'To Get the shot -Men in kuppaya standing shot.',
  'eg:Baale kodupa time or any traditional dance etc.',
  'Women in vastraas/ dance',
]

function PeopleIntro() {
  return (
    <Box sx={{ display: 'grid', gridTemplateColumns: '25% 1fr', height: openingHeight }}>
      <Box
        sx={{
          bgcolor: brand.ink,
          display: 'flex',
          alignItems: 'flex-end',
          px: '32px',
          pb: '40px',
          boxSizing: 'border-box',
        }}
      >
        <Stack sx={{ gap: '10px' }}>
          {shotNotes.map((line) => (
            <Typography
              key={line}
              sx={{ fontFamily: brand.sans, fontSize: 18, lineHeight: 1.35, color: brand.cream }}
            >
              {line}
            </Typography>
          ))}
        </Stack>
      </Box>
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundImage: photoBackground(photos.peopleHero),
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <Typography
          component="h1"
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
          The People
        </Typography>
      </Box>
    </Box>
  )
}

const keepers = [
  ['Not every coffee farmer leaves behind a legacy.', 'Kodava families do.'],
  [
    'For generations they have cultivated coffee with a philosophy that',
    'modern agriculture is only now beginning to understand.',
  ],
  [
    'Healthy forests create healthy farms.',
    'Healthy farms create healthy communities.',
    'Healthy communities create extraordinary coffee.',
  ],
  [
    'Today, fourth and fifth generation farmers continue this quiet tradition.',
    'Their greatest inheritance is not the land itself.',
    'It is knowing how to care for the land & the wisdom to protect it.',
  ],
]

function Keepers() {
  return (
    <Stack sx={{ bgcolor: brand.cream, alignItems: 'center', pt: '112px', pb: '120px', gap: '40px' }}>
      <SectionTitle>The Keepers Of The Land</SectionTitle>
      {keepers.map((lines) => (
        <Box key={lines[0]} sx={{ textAlign: 'center' }}>
          {lines.map((line) => (
            <Typography
              key={line}
              className="begur-keepers-copy"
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

export function PeoplePage() {
  return (
    <SiteFrame>
      <PeopleIntro />
      <Keepers />
      <PhotoBand image={photos.peopleHall} label="The People" />
      <Box sx={{ height: 38 }} />
      <PhotoBand image={photos.peopleCourtyard} label="The People" />
      <Box sx={{ height: 38 }} />
      <Box
        role="img"
        aria-label="The People"
        sx={{ position: 'relative', display: 'grid', gridTemplateColumns: '1fr 1fr', height: draft.hero }}
      >
        <Box
          sx={{
            backgroundImage: photoBackground(photos.peopleTheyyamLeft),
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <Box
          sx={{
            backgroundImage: photoBackground(photos.peopleTheyyamRight),
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <Typography
          className="begur-serif"
          sx={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: brand.serif,
            color: brand.cream,
            fontSize: draft.heroTitle,
            fontWeight: 400,
            lineHeight: 1,
            pointerEvents: 'none',
          }}
        >
          The People
        </Typography>
      </Box>
      <Box sx={{ height: 38 }} />
      <PhotoBand image={photos.peopleDance} label="The People" />
    </SiteFrame>
  )
}
