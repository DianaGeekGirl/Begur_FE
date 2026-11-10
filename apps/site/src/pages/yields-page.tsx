import { GdsBox } from '@granicus/gds-core/GdsBox'
import { GdsStack } from '@granicus/gds-core/GdsStack'
import { GdsTypography } from '@granicus/gds-core/GdsTypography'

import { brand, draft } from '@/brand.ts'
import { photos } from '@/photos.ts'
import { PhotoBand, SectionTitle, SiteFrame } from '@/shell/site-frame.tsx'

const intro = [
  'It is the connective tissue of the entire Indian coffee value chain - the institution that sits',
  'between the farmer and the cup, between raw talent and skilled professional, between',
  'tradition and global standards.',
]

function YieldsMark() {
  return (
    <GdsStack sx={{ alignItems: 'center', gap: '18px', mt: '28px' }}>
      <svg width="84" height="78" viewBox="0 0 84 78" fill="none" aria-hidden="true">
        <path d="M10 6 L36 42" stroke={brand.ink} strokeWidth="9" strokeLinecap="square" />
        <path d="M74 6 L46 44" stroke={brand.coral} strokeWidth="9" strokeLinecap="square" />
        <rect x="32" y="38" width="8" height="34" fill={brand.ink} />
        <rect x="44" y="38" width="8" height="34" fill={brand.ink} />
      </svg>
      <GdsTypography
        className="begur-story-heading"
        sx={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 700, fontSize: 18, letterSpacing: '0.42em', color: brand.ink }}
      >
        BEGUR
      </GdsTypography>
      <GdsTypography
        className="begur-story-heading"
        sx={{
          mt: '-10px',
          fontFamily: 'Montserrat, sans-serif',
          fontWeight: 700,
          fontSize: 72,
          letterSpacing: '0.18em',
          lineHeight: 0.9,
          color: brand.ink,
        }}
      >
        YIELDS
      </GdsTypography>
      <GdsTypography sx={{ fontFamily: 'Montserrat, sans-serif', fontSize: 16, letterSpacing: '0.22em', color: brand.ink }}>
        FARM
        <span style={{ color: brand.coral }}> • KNOWLEDGE • </span>
        FUTURE
      </GdsTypography>
    </GdsStack>
  )
}

export function YieldsPage() {
  return (
    <SiteFrame>
      <PhotoBand image={photos.yields} height={draft.hero} />
      <GdsStack sx={{ bgcolor: brand.cream, alignItems: 'center', pt: '112px', pb: '120px', gap: '36px' }}>
        <SectionTitle>Farm. Knowledge. Future.</SectionTitle>
        <GdsBox sx={{ textAlign: 'center' }}>
          {intro.map((line) => (
            <GdsTypography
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
            </GdsTypography>
          ))}
        </GdsBox>
        <YieldsMark />
      </GdsStack>
    </SiteFrame>
  )
}
