import Box from '@mui/material/Box'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'

import { brand, draft, openingHeight } from '@/brand.ts'
import { photoBackground, photos } from '@/photos.ts'
import { BodyCopy, SectionTitle, SiteFrame } from '@/shell/site-frame.tsx'

const imageNotes = [
  'To decide',
  'green beans getting roasted, different roasters check',
  'mudaremane for spec details',
]

function RoastedIntro() {
  return (
    <Box
      sx={{
        position: 'relative',
        height: openingHeight,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundImage: photoBackground(photos.roasted),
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
        Roasted Coffee
      </Typography>
      <Box sx={{ position: 'absolute', left: '48px', top: '50%', transform: 'translateY(-50%)', maxWidth: 460 }}>
        {imageNotes.map((line) => (
          <Typography key={line} sx={{ fontFamily: brand.sans, fontSize: 16, lineHeight: 1.45, color: brand.cream }}>
            {line}
          </Typography>
        ))}
      </Box>
    </Box>
  )
}

export function RoastedPage() {
  return (
    <SiteFrame>
      <RoastedIntro />
      <Stack sx={{ px: '160px', pt: '96px', pb: '88px', gap: '28px', alignItems: 'center' }}>
        <SectionTitle>From Bean to Cup</SectionTitle>
        <BodyCopy>
          Our roasted coffees bring the character of Coorg into the cup, with carefully selected beans roasted to reveal their inherent qualities. Designed for those who want to experience Begur coffee ready to brew, they offer a more direct expression of the origin, from farm to finished coffee.
        </BodyCopy>
        <BodyCopy>Craft roasted to reveal the distinctive character of Kodagu. Balanced. Sweet. Complex. True to origin.</BodyCopy>
        <img src={photos.sacks} alt="Begur coffee sacks" style={{ width: 'min(520px, 100%)', height: 'auto', marginTop: 24 }} />
      </Stack>
    </SiteFrame>
  )
}
