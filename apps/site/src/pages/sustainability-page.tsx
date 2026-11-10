import { GdsBox } from '@granicus/gds-core/GdsBox'
import { GdsStack } from '@granicus/gds-core/GdsStack'
import { GdsTypography } from '@granicus/gds-core/GdsTypography'

import { brand, draft } from '@/brand.ts'
import { photoBackground, photos } from '@/photos.ts'
import { SectionTitle, SiteFrame } from '@/shell/site-frame.tsx'

const quote = [
  '"We don\'t inherit forests from previous generations.',
  'We borrow them from the generations',
  'that will one day harvest beneath their shade."',
]

const intro = [
  'Long before sustainability became a global movement, it was simply the way coffee was grown in Kodagu.',
  'At Begur, we continue this legacy by partnering with farmers who cultivate coffee in harmony with forests,',
  'wildlife and local communities. Guided by internationally recognised standards such as',
  'Rainforest Alliance and 4C, we combine responsible farming with transparent sourcing to protect both',
  'people and the landscape. Sustainability is not a programme, it is the foundation of every harvest.',
]

const points = [
  {
    title: 'Rainforest Alliance & 4C',
    copy: 'Our partner farms follow globally recognised sustainability standards that promote responsible agriculture, biodiversity conservation and ethical livelihoods. These certifications reinforce our commitment to transparency, environmental stewardship and continuous improvement across the coffee value chain.',
  },
  {
    title: 'Forest & Wildlife',
    copy: 'Nestled within the Western Ghats, our shade-grown coffee thrives beneath a canopy of native trees in one of the world’s richest biodiversity hotspots. This living forest provides habitat for elephants, over 109 bird species and countless forms of wildlife, proving that exceptional coffee and thriving ecosystems can coexist.',
  },
  {
    title: 'Water & Soil',
    copy: 'Healthy coffee begins with healthy land. By protecting soil health and managing water responsibly, our farmers preserve the natural resources that sustain every harvest, ensuring productive farms for generations to come.',
  },
  {
    title: 'Community',
    copy: 'Sustainability begins with people. Through direct sourcing, local value addition and long-term partnerships, we create opportunities that strengthen farming families, empower women and help preserve the cultural heritage of Kodagu.',
  },
] as const

function QuoteBand() {
  return (
    <GdsBox
      sx={{
        height: draft.hero,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundImage: photoBackground(photos.grove),
        backgroundSize: 'cover',
        backgroundPosition: 'center 30%',
        px: '80px',
      }}
    >
      <GdsBox sx={{ bgcolor: 'rgba(28, 32, 28, 0.55)', px: '48px', py: '28px', maxWidth: 1480 }}>
        {quote.map((line) => (
          <GdsTypography
            key={line}
            className="begur-serif"
            sx={{
              display: 'block',
              fontFamily: brand.serif,
              color: brand.cream,
              fontSize: 40,
              fontWeight: 400,
              lineHeight: 1.35,
              textAlign: 'center',
            }}
          >
            {line}
          </GdsTypography>
        ))}
      </GdsBox>
    </GdsBox>
  )
}

export function SustainabilityPage() {
  return (
    <SiteFrame>
      <QuoteBand />
      <GdsStack sx={{ bgcolor: brand.cream, alignItems: 'center', pt: '112px', pb: '120px', gap: '48px' }}>
        <SectionTitle>Stewardship, Not Just Sustainability</SectionTitle>
        <GdsBox sx={{ textAlign: 'center', maxWidth: 1180 }}>
          {intro.map((line) => (
            <GdsTypography
              key={line}
              className="begur-section-copy"
              sx={{
                display: 'block',
                fontFamily: 'Montserrat, sans-serif',
                fontSize: draft.body,
                fontWeight: 400,
                lineHeight: '34px',
                color: brand.ink,
              }}
            >
              {line}
            </GdsTypography>
          ))}
        </GdsBox>
        <GdsBox
          sx={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            columnGap: '80px',
            rowGap: '48px',
            width: 1180,
            textAlign: 'left',
          }}
        >
          {points.map((point) => (
            <GdsStack key={point.title} sx={{ gap: '10px' }}>
              <GdsTypography
                className="begur-story-heading"
                sx={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 700, fontSize: 20, color: brand.ink }}
              >
                {point.title}
              </GdsTypography>
              <GdsTypography
                className="begur-section-copy"
                sx={{ fontFamily: 'Montserrat, sans-serif', fontSize: 18, lineHeight: 1.55, color: brand.ink }}
              >
                {point.copy}
              </GdsTypography>
            </GdsStack>
          ))}
        </GdsBox>
      </GdsStack>
    </SiteFrame>
  )
}
