import Box from '@mui/material/Box'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'

import { brand, draft } from '@/brand.ts'
import { photoBackground, photos } from '@/photos.ts'
import { PhotoBand, SectionTitle, SiteFrame } from '@/shell/site-frame.tsx'

const flowerNotes = [
  'Large cinematic landscape estates / sacred groves.',
  'Pictures from begur wildness insta. To use real videos of the spaces with sound on of',
  'birds crickets water etc. not ai generated',
]

const region = [
  ['A Living Forest. A Living Tradition.', "Kodagu is one of the world's richest biodiversity hotspots."],
  [
    'Coffee grows beneath native trees alongside wildlife, birds and dense forests',
    'that shape every harvest. Towering Silver Oak, wild pepper vines, cardamom and native',
    "trees create one of the world's most remarkable shade-grown coffee ecosystems.",
  ],
  [
    'Elephants roam these forests. Hornbills nest overhead.',
    'More than a hundred bird species thrive here. Coffee is simply another resident of this',
    'extraordinary landscape. It borrows its character from everything around it.',
  ],
]

function LandIntro() {
  return (
    <Box
      sx={{
        position: 'relative',
        height: draft.hero,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundImage: photoBackground(photos.landHero),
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
        The Land
      </Typography>
      <Box sx={{ position: 'absolute', left: '48px', bottom: '36px', maxWidth: 980 }}>
        {flowerNotes.map((line) => (
          <Typography
            key={line}
            sx={{ fontFamily: brand.sans, fontSize: 18, lineHeight: 1.45, color: brand.white }}
          >
            {line}
          </Typography>
        ))}
      </Box>
    </Box>
  )
}

function Region() {
  return (
    <Stack sx={{ bgcolor: brand.cream, alignItems: 'center', pt: '112px', pb: '120px', gap: '40px' }}>
      <SectionTitle>A Region Like No Other</SectionTitle>
      {region.map((lines) => (
        <Box key={lines[0]} sx={{ textAlign: 'center' }}>
          {lines.map((line) => (
            <Typography
              key={line}
              className="begur-section-copy"
              sx={{
                display: 'block',
                fontFamily: 'Montserrat, sans-serif',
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

export function LandPage() {
  return (
    <SiteFrame>
      <LandIntro />
      <Region />
      <PhotoBand image={photos.landFalls} label="The Land" note="need to get irruppu picture here" />
      <Box sx={{ height: 38 }} />
      <PhotoBand image={photos.landGathering} label="The Land" />
      <Box sx={{ height: 38 }} />
      <PhotoBand image={photos.landPath} label="The Land" />
    </SiteFrame>
  )
}
