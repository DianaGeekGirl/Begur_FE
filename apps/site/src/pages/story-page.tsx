import { GdsBox } from '@granicus/gds-core/GdsBox'
import { GdsStack } from '@granicus/gds-core/GdsStack'
import { GdsTypography } from '@granicus/gds-core/GdsTypography'

import { brand, draft } from '@/brand.ts'
import { photoBackground, photos } from '@/photos.ts'
import { PhotoBand, SectionTitle, SiteFrame } from '@/shell/site-frame.tsx'

const visualNotes = [
  'Visual: Begur mill exterior shot, jute sack shots, /',
  'loaders with sacks filling green beans.',
]

const why = [
  'Begur - more than a Coffee Company.',
  'It was founded to create a future where farming families prosper, forests flourish and',
  'the next generation chooses to remain connected to the land.',
]

const promises = [
  'A promise to farmers',
  'A promise to forests',
  'A promise to future generations',
  'And ultimately',
  'A promise to every customer.',
]

const pillars = [
  { label: ['Fair market', 'access'], icon: 'market' },
  { label: ['Value addition', 'at source'], icon: 'value' },
  { label: ['Sustainable', 'farming'], icon: 'farming' },
] as const

function PillarIcon({ name }: { name: (typeof pillars)[number]['icon'] }) {
  const stroke = brand.coral
  if (name === 'market') {
    return (
      <svg width="56" height="56" viewBox="0 0 56 56" fill="none" aria-hidden="true">
        <circle cx="28" cy="28" r="9" stroke={stroke} strokeWidth="1.6" />
        <ellipse cx="28" cy="28" rx="4" ry="9" stroke={stroke} strokeWidth="1.6" />
        <path d="M19 28h18M20.5 24.2c5 1.6 10 1.6 15 0M20.5 31.8c5-1.6 10-1.6 15 0" stroke={stroke} strokeWidth="1.6" />
        <path d="M38 14.5a18 18 0 0 1 6 11" stroke={stroke} strokeWidth="1.6" strokeLinecap="round" />
        <path d="M44 12.5v6.5h-6.5" stroke={stroke} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M18 41.5a18 18 0 0 1-6-11" stroke={stroke} strokeWidth="1.6" strokeLinecap="round" />
        <path d="M12 43.5v-6.5h6.5" stroke={stroke} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    )
  }
  if (name === 'value') {
    return (
      <svg width="56" height="56" viewBox="0 0 56 56" fill="none" aria-hidden="true">
        <path d="M18 30c0 8 4.2 13 10 13s10-5 10-13" stroke={stroke} strokeWidth="1.6" strokeLinecap="round" />
        <path d="M18 30c2.2-3 4.2-4.2 6.4-4.2M38 30c-2.2-3-4.2-4.2-6.4-4.2" stroke={stroke} strokeWidth="1.6" strokeLinecap="round" />
        <path d="M28 26V14" stroke={stroke} strokeWidth="1.6" strokeLinecap="round" />
        <path d="M28 18c3-2.4 6.2-2.2 8.2-.4M28 20.5c-2.8-2-5.6-1.6-7.4.2" stroke={stroke} strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    )
  }
  return (
    <svg width="56" height="56" viewBox="0 0 56 56" fill="none" aria-hidden="true">
      <path d="M34 16h8v8" stroke={stroke} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M42 16c-2.4 10-8 16-16 18" stroke={stroke} strokeWidth="1.6" strokeLinecap="round" />
      <path d="M22 40H14v-8" stroke={stroke} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M14 40c2.4-10 8-16 16-18" stroke={stroke} strokeWidth="1.6" strokeLinecap="round" />
      <path d="M28 22c2.2 2.4 2.4 5 .4 7.2-2 2.2-4.8 2-7-.2 2.4.2 4.2-.6 5.2-2.2" stroke={stroke} strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  )
}

function StoryIntro() {
  return (
    <GdsBox
      sx={{
        position: 'relative',
        height: draft.hero,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundImage: photoBackground(photos.storyHero),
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
        Our Story
      </GdsTypography>
      <GdsBox sx={{ position: 'absolute', left: '48px', top: '50%', transform: 'translateY(-50%)', maxWidth: 420 }}>
        {visualNotes.map((line) => (
          <GdsTypography key={line} sx={{ fontFamily: brand.sans, fontSize: 16, lineHeight: 1.45, color: brand.white }}>
            {line}
          </GdsTypography>
        ))}
      </GdsBox>
    </GdsBox>
  )
}

function StoryCopy() {
  return (
    <GdsStack sx={{ bgcolor: brand.cream, alignItems: 'center', pt: '112px', pb: '120px', gap: '36px' }}>
      <SectionTitle>Why Begur Exists</SectionTitle>
      <GdsBox sx={{ textAlign: 'center' }}>
        {why.map((line) => (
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
      <GdsTypography
        className="begur-story-heading"
        sx={{
          fontFamily: 'Montserrat, sans-serif',
          fontWeight: 700,
          fontSize: 26,
          color: brand.coral,
          textAlign: 'center',
        }}
      >
        Building Prosperity at Origin
      </GdsTypography>
      <GdsBox sx={{ display: 'flex', alignItems: 'center', width: 860 }}>
        {pillars.map((pillar, index) => (
          <GdsBox key={pillar.icon} sx={{ display: 'flex', alignItems: 'center', flex: 1 }}>
            {index > 0 ? <GdsBox sx={{ width: '1px', height: 88, bgcolor: brand.coral, flexShrink: 0 }} /> : null}
            <GdsStack sx={{ alignItems: 'center', gap: '12px', flex: 1 }}>
              <PillarIcon name={pillar.icon} />
              <GdsTypography
                className="begur-story-heading"
                sx={{
                  fontFamily: 'Montserrat, sans-serif',
                  fontWeight: 600,
                  fontSize: 14,
                  letterSpacing: '0.08em',
                  lineHeight: 1.35,
                  textAlign: 'center',
                  textTransform: 'uppercase',
                  color: brand.ink,
                }}
              >
                {pillar.label[0]}
                <br />
                {pillar.label[1]}
              </GdsTypography>
            </GdsStack>
          </GdsBox>
        ))}
      </GdsBox>
      <GdsTypography
        className="begur-story-heading"
        sx={{
          mt: '12px',
          fontFamily: 'Montserrat, sans-serif',
          fontWeight: 700,
          fontSize: 26,
          color: brand.ink,
          textAlign: 'center',
        }}
      >
        Every Bean Carries A Promise
      </GdsTypography>
      <GdsBox sx={{ textAlign: 'center', mt: '-12px' }}>
        {promises.map((line) => (
          <GdsTypography
            key={line}
            className="begur-section-copy"
            sx={{
              display: 'block',
              fontFamily: 'Montserrat, sans-serif',
              fontSize: draft.body,
              fontWeight: 400,
              lineHeight: '36px',
              color: brand.ink,
            }}
          >
            {line}
          </GdsTypography>
        ))}
      </GdsBox>
    </GdsStack>
  )
}

export function StoryPage() {
  return (
    <SiteFrame>
      <StoryIntro />
      <StoryCopy />
      <PhotoBand image={photos.storyStore} label="Our Story" />
      <GdsBox sx={{ height: 38 }} />
      <PhotoBand image={photos.storyMill} label="Our Story" />
    </SiteFrame>
  )
}
