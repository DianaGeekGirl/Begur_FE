import { GdsBox } from '@granicus/gds-core/GdsBox'
import { GdsStack } from '@granicus/gds-core/GdsStack'
import { GdsTypography } from '@granicus/gds-core/GdsTypography'

import { brand, draft } from '@/brand.ts'
import { photoBackground, photos } from '@/photos.ts'
import { PhotoBand, SectionTitle, SiteFrame } from '@/shell/site-frame.tsx'

const shotNotes = [
  'To Get the shot -Men in kuppaya standing shot.',
  'eg:Baale kodupa time or any traditional dance etc.',
  'Women in vastraas/ dance',
]

function PeopleIntro() {
  return (
    <GdsBox sx={{ display: 'grid', gridTemplateColumns: '25% 1fr', height: draft.hero }}>
      <GdsBox
        sx={{
          bgcolor: brand.olive,
          display: 'flex',
          alignItems: 'flex-end',
          px: '32px',
          pb: '40px',
          boxSizing: 'border-box',
        }}
      >
        <GdsStack sx={{ gap: '10px' }}>
          {shotNotes.map((line) => (
            <GdsTypography
              key={line}
              sx={{ fontFamily: brand.sans, fontSize: 18, lineHeight: 1.35, color: brand.cream }}
            >
              {line}
            </GdsTypography>
          ))}
        </GdsStack>
      </GdsBox>
      <GdsBox
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundImage: photoBackground(photos.peopleHero),
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <GdsTypography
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
        </GdsTypography>
      </GdsBox>
    </GdsBox>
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
    <GdsStack sx={{ bgcolor: brand.cream, alignItems: 'center', pt: '112px', pb: '120px', gap: '40px' }}>
      <SectionTitle>The Keepers Of The Land</SectionTitle>
      {keepers.map((lines) => (
        <GdsBox key={lines[0]} sx={{ textAlign: 'center' }}>
          {lines.map((line) => (
            <GdsTypography
              key={line}
              className="begur-keepers-copy"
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
            </GdsTypography>
          ))}
        </GdsBox>
      ))}
    </GdsStack>
  )
}

export function PeoplePage() {
  return (
    <SiteFrame>
      <PeopleIntro />
      <Keepers />
      <PhotoBand image={photos.peopleHall} label="The People" />
      <GdsBox sx={{ height: 38 }} />
      <PhotoBand image={photos.peopleCourtyard} label="The People" />
      <GdsBox sx={{ height: 38 }} />
      <GdsBox
        role="img"
        aria-label="The People"
        sx={{ position: 'relative', display: 'grid', gridTemplateColumns: '1fr 1fr', height: draft.hero }}
      >
        <GdsBox
          sx={{
            backgroundImage: photoBackground(photos.peopleTheyyamLeft),
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <GdsBox
          sx={{
            backgroundImage: photoBackground(photos.peopleTheyyamRight),
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <GdsTypography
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
        </GdsTypography>
      </GdsBox>
      <GdsBox sx={{ height: 38 }} />
      <PhotoBand image={photos.peopleDance} label="The People" />
    </SiteFrame>
  )
}
