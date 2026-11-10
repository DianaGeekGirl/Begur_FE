import { GdsStack } from '@granicus/gds-core/GdsStack'

import { photos } from '@/photos.ts'
import { BodyCopy, Hero, SectionTitle, SiteFrame } from '@/shell/site-frame.tsx'

export function TrainingPage() {
  return (
    <SiteFrame>
      <Hero title="Training at Yields" image={photos.training} />
      <GdsStack sx={{ px: '160px', pt: '96px', pb: '88px', gap: '28px', alignItems: 'center' }}>
        <SectionTitle>Farm. Knowledge. Future.</SectionTitle>
        <BodyCopy>
          Training at Yields sits between the farmer and the cup, between raw talent and a skilled professional, and between tradition and global standards.
        </BodyCopy>
      </GdsStack>
    </SiteFrame>
  )
}
