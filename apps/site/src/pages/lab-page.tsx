import { GdsStack } from '@granicus/gds-core/GdsStack'

import { photos } from '@/photos.ts'
import { BodyCopy, Hero, SectionTitle, SiteFrame } from '@/shell/site-frame.tsx'

export function LabPage() {
  return (
    <SiteFrame>
      <Hero title="Lab Services at Yields" image={photos.lab} />
      <GdsStack sx={{ px: '160px', pt: '96px', pb: '88px', gap: '28px', alignItems: 'center' }}>
        <SectionTitle>Future. Coffee Science.</SectionTitle>
        <BodyCopy>
          The Yields lab reads the harvest: cup quality, moisture, and the character of each lot, so every shipment can be described with the same care that grew it.
        </BodyCopy>
      </GdsStack>
    </SiteFrame>
  )
}
